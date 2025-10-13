#!/bin/bash

# AWS Deployment Script for GOSRT Regulatory Compliance DSL System
# This script automates the deployment process to AWS Elastic Beanstalk

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
AWS_REGION="us-east-1"
EB_APP_NAME="gosrt-regulatory-dsl"
EB_ENV_NAME="production"
S3_BUCKET_NAME="gosrt-deployment-bucket-$(date +%s | cut -c 6-10)"
NOTIFICATION_EMAIL="your-email@example.com"

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check prerequisites
check_prerequisites() {
    print_status "Checking prerequisites..."
    
    # Check AWS CLI
    if ! command -v aws &> /dev/null; then
        print_error "AWS CLI is not installed. Please install it first."
        exit 1
    fi
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install it first."
        exit 1
    fi
    
    # Check npm
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed. Please install it first."
        exit 1
    fi
    
    # Check EB CLI
    if ! command -v eb &> /dev/null; then
        print_error "EB CLI is not installed. Please install it first."
        exit 1
    fi
    
    # Check AWS credentials
    if ! aws sts get-caller-identity &> /dev/null; then
        print_error "AWS credentials not configured. Please run 'aws configure'."
        exit 1
    fi
    
    print_status "Prerequisites check completed."
}

# Install dependencies
install_dependencies() {
    print_status "Installing dependencies..."
    
    # Clean install to ensure production dependencies
    npm ci --production
    
    # Install development dependencies for build
    npm install
    
    print_status "Dependencies installed successfully."
}

# Build application
build_application() {
    print_status "Building application..."
    
    # Build Next.js application
    npm run build
    
    # Generate Prisma client
    npm run db:generate
    
    print_status "Application built successfully."
}

# Create deployment package
create_deployment_package() {
    print_status "Creating deployment package..."
    
    # Create temporary directory for deployment
    DEPLOY_DIR="deploy-temp"
    rm -rf $DEPLOY_DIR
    mkdir -p $DEPLOY_DIR
    
    # Copy application files
    cp -r . $DEPLOY_DIR/
    
    # Remove development files and dependencies
    cd $DEPLOY_DIR
    rm -rf node_modules
    rm -rf .git
    rm -rf .next
    rm -rf dev.log
    rm -rf server.log
    
    # Install production dependencies only
    npm ci --production
    
    # Create zip package
    cd ..
    zip -r gosrt-deployment.zip $DEPLOY_DIR/
    
    # Clean up
    rm -rf $DEPLOY_DIR
    
    print_status "Deployment package created successfully."
}

# Initialize Elastic Beanstalk
initialize_eb() {
    print_status "Initializing Elastic Beanstalk..."
    
    # Create S3 bucket for deployment
    aws s3 mb s3://$S3_BUCKET_NAME --region $AWS_REGION
    
    # Initialize EB application
    eb init -p "Node.js 18 running on 64bit Amazon Linux 2" \
           -r $AWS_REGION \
           -k "gosrt-prod-key" \
           $EB_APP_NAME
    
    print_status "Elastic Beanstalk initialized successfully."
}

# Create EB environment
create_eb_environment() {
    print_status "Creating Elastic Beanstalk environment..."
    
    # Create environment with configuration
    eb create $EB_ENV_NAME \
        --single \
        --instance-type t3.medium \
        --database \
        --database.engine postgres \
        --database.instance db.t3.medium \
        --database.size 100 \
        --database.version 15.7 \
        --database.username gosrt_admin \
        --database.password $(openssl rand -base64 32) \
        --vpc.id ${VPC_ID} \
        --vpc.ec2subnets ${SUBNET_IDS} \
        --vpc.elbsubnets ${ELB_SUBNET_IDS} \
        --vpc.publicip \
        --vpc.securitygroups ${SECURITY_GROUPS} \
        --tags Environment=production,Application=gosrt \
        --cname gosrt-regulatory-dsl \
        --timeout 30
    
    print_status "Elastic Beanstalk environment created successfully."
}

# Deploy application
deploy_application() {
    print_status "Deploying application..."
    
    # Upload deployment package to S3
    aws s3 cp gosrt-deployment.zip s3://$S3_BUCKET_NAME/
    
    # Deploy to Elastic Beanstalk
    eb deploy $EB_ENV_NAME --timeout 30
    
    print_status "Application deployed successfully."
}

# Configure environment variables
configure_environment() {
    print_status "Configuring environment variables..."
    
    # Set environment variables
    eb setenv \
        NODE_ENV=production \
        PORT=8080 \
        NEXTAUTH_URL="https://$(eb status $EB_ENV_NAME | grep CNAME | awk '{print $2}')" \
        NEXTAUTH_SECRET=$(openssl rand -base64 32) \
        DATABASE_URL="postgresql://gosrt_admin:$(aws rds describe-db-instances --db-instance-identifier gosrt-prod-db --query 'DBInstances[0].MasterUserPassword' --output text)@$(aws rds describe-db-instances --db-instance-identifier gosrt-prod-db --query 'DBInstances[0].Endpoint.Address' --output text):5432/gosrt_db" \
        REDIS_URL="redis://$(aws elasticache describe-replication-groups --replication-group-id gosrt-redis-cluster --query 'ReplicationGroups[0].PrimaryEndPoint.Address' --output text):6379" \
        ZAI_API_KEY="${ZAI_API_KEY}" \
        ENCRYPTION_KEY=$(openssl rand -base64 32) \
        WEBHOOK_URL="${WEBHOOK_URL}" \
        NOTIFICATION_EMAIL="$NOTIFICATION_EMAIL" \
        ASSETS_BUCKET="$S3_BUCKET_NAME" \
        SSL_CERTIFICATE_ID="${SSL_CERTIFICATE_ID}"
    
    print_status "Environment variables configured successfully."
}

# Run database migrations
run_database_migrations() {
    print_status "Running database migrations..."
    
    # Get EB instance IP
    EB_IP=$(eb ssh --command "curl -s http://169.254.169.254/latest/meta-data/local-ipv4")
    
    # SSH into EB instance and run migrations
    eb ssh --command "cd /var/app/current && npm run db:migrate"
    
    print_status "Database migrations completed successfully."
}

# Run database seed
run_database_seed() {
    print_status "Running database seed..."
    
    # SSH into EB instance and run seed
    eb ssh --command "cd /var/app/current && npm run db:seed"
    
    print_status "Database seed completed successfully."
}

# Test deployment
test_deployment() {
    print_status "Testing deployment..."
    
    # Get EB URL
    EB_URL=$(eb status $EB_ENV_NAME | grep CNAME | awk '{print $2}')
    
    # Test health endpoint
    if curl -f "https://$EB_URL/api/health" > /dev/null 2>&1; then
        print_status "Health check passed."
    else
        print_error "Health check failed."
        exit 1
    fi
    
    # Test main page
    if curl -f "https://$EB_URL" > /dev/null 2>&1; then
        print_status "Main page test passed."
    else
        print_error "Main page test failed."
        exit 1
    fi
    
    print_status "Deployment tests completed successfully."
}

# Clean up
cleanup() {
    print_status "Cleaning up..."
    
    # Remove local deployment package
    rm -f gosrt-deployment.zip
    
    print_status "Cleanup completed."
}

# Main deployment function
main() {
    print_status "Starting AWS deployment process..."
    
    # Check prerequisites
    check_prerequisites
    
    # Install dependencies
    install_dependencies
    
    # Build application
    build_application
    
    # Create deployment package
    create_deployment_package
    
    # Initialize Elastic Beanstalk
    initialize_eb
    
    # Create EB environment
    create_eb_environment
    
    # Deploy application
    deploy_application
    
    # Configure environment variables
    configure_environment
    
    # Run database migrations
    run_database_migrations
    
    # Run database seed
    run_database_seed
    
    # Test deployment
    test_deployment
    
    # Clean up
    cleanup
    
    print_status "AWS deployment completed successfully!"
    print_status "Application URL: https://$(eb status $EB_ENV_NAME | grep CNAME | awk '{print $2}')"
}

# Run main function
main "$@"