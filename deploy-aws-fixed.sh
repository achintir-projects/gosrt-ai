#!/bin/bash

# GOSRT AWS Deployment Script
# This script builds and deploys the GOSRT application to AWS Elastic Beanstalk

set -e

echo "🚀 Starting GOSRT AWS deployment..."

# Configuration
APP_NAME="gosrt-app"
ENV_NAME="gosrt-app-env"
REGION="us-east-1"
S3_BUCKET="gosrt-app-deploy-bucket"
VERSION_LABEL="gosrt-$(date +%Y%m%d-%H%M%S)"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Helper functions
log_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

log_warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check prerequisites
check_prerequisites() {
    log_info "Checking prerequisites..."
    
    # Check AWS CLI
    if ! command -v aws &> /dev/null; then
        log_error "AWS CLI is not installed. Please install it first."
        exit 1
    fi
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        log_error "Node.js is not installed. Please install it first."
        exit 1
    fi
    
    # Check npm
    if ! command -v npm &> /dev/null; then
        log_error "npm is not installed. Please install it first."
        exit 1
    fi
    
    # Check if logged in to AWS
    if ! aws sts get-caller-identity &> /dev/null; then
        log_error "Not logged in to AWS. Please run 'aws configure' first."
        exit 1
    fi
    
    log_info "Prerequisites check passed."
}

# Build the application
build_application() {
    log_info "Building the application..."
    
    # Clean previous builds
    rm -rf .next dist
    
    # Install dependencies
    npm ci
    
    # Generate Prisma client
    npx prisma generate
    
    # Build the application
    npm run build
    
    log_info "Application built successfully."
}

# Create deployment package
create_deployment_package() {
    log_info "Creating deployment package..."
    
    # Create a temporary directory for the package
    PACKAGE_DIR="deploy-package"
    rm -rf $PACKAGE_DIR
    mkdir -p $PACKAGE_DIR
    
    # Copy necessary files
    cp -r .next $PACKAGE_DIR/
    cp -r public $PACKAGE_DIR/
    cp -r prisma $PACKAGE_DIR/
    cp package.json $PACKAGE_DIR/
    cp package-lock.json $PACKAGE_DIR/
    cp server.ts $PACKAGE_DIR/
    cp start-production.ts $PACKAGE_DIR/
    cp deployment-init.ts $PACKAGE_DIR/
    cp Procfile $PACKAGE_DIR/
    cp -r .ebextensions $PACKAGE_DIR/
    cp Dockerfile $PACKAGE_DIR/
    
    # Create .zip file
    cd $PACKAGE_DIR
    zip -r ../gosrt-deployment.zip .
    cd ..
    
    # Clean up
    rm -rf $PACKAGE_DIR
    
    log_info "Deployment package created: gosrt-deployment.zip"
}

# Upload to S3
upload_to_s3() {
    log_info "Uploading deployment package to S3..."
    
    # Check if S3 bucket exists, create if not
    if ! aws s3 ls "s3://$S3_BUCKET" 2>&1 | grep -q 'NoSuchBucket'; then
        log_info "Creating S3 bucket: $S3_BUCKET"
        aws s3 mb "s3://$S3_BUCKET" --region $REGION
    fi
    
    # Upload the package
    aws s3 cp gosrt-deployment.zip "s3://$S3_BUCKET/$VERSION_LABEL.zip"
    
    log_info "Deployment package uploaded to S3."
}

# Deploy to Elastic Beanstalk
deploy_to_eb() {
    log_info "Deploying to Elastic Beanstalk..."
    
    # Check if application exists, create if not
    if ! aws elasticbeanstalk describe-applications --application-names $APP_NAME --region $REGION 2>&1 | grep -q "$APP_NAME"; then
        log_info "Creating Elastic Beanstalk application: $APP_NAME"
        aws elasticbeanstalk create-application \
            --application-name $APP_NAME \
            --description "GOSRT Regulatory Compliance Application" \
            --region $REGION
    fi
    
    # Create application version
    aws elasticbeanstalk create-application-version \
        --application-name $APP_NAME \
        --version-label $VERSION_LABEL \
        --source-bundle S3Bucket=$S3_BUCKET,S3Key=$VERSION_LABEL.zip \
        --region $REGION
    
    # Check if environment exists, update or create
    if aws elasticbeanstalk describe-environments --application-names $APP_NAME --environment-names $ENV_NAME --region $REGION 2>&1 | grep -q "$ENV_NAME"; then
        log_info "Updating existing environment: $ENV_NAME"
        aws elasticbeanstalk update-environment \
            --application-name $APP_NAME \
            --environment-name $ENV_NAME \
            --version-label $VERSION_LABEL \
            --region $REGION
    else
        log_info "Creating new environment: $ENV_NAME"
        aws elasticbeanstalk create-environment \
            --application-name $APP_NAME \
            --environment-name $ENV_NAME \
            --version-label $VERSION_LABEL \
            --solution-stack-name "64bit Amazon Linux 2023 v6.6.6 running Node.js 22" \
            --option-settings \
                Namespace=aws:elasticbeanstalk:environment,OptionName=EnvironmentType,Value=LoadBalanced \
                Namespace=aws:elasticbeanstalk:environment,OptionName=LoadBalancerType,Value=application \
                Namespace=aws:autoscaling:launchconfiguration,OptionName=InstanceType,Value=t3.micro \
                Namespace=aws:autoscaling:asg,OptionName=MinSize,Value=2 \
                Namespace=aws:autoscaling:asg,OptionName=MaxSize,Value=4 \
            --region $REGION
    fi
    
    log_info "Deployment initiated. Monitoring environment status..."
}

# Monitor deployment
monitor_deployment() {
    log_info "Monitoring deployment progress..."
    
    while true; do
        STATUS=$(aws elasticbeanstalk describe-environments \
            --application-names $APP_NAME \
            --environment-names $ENV_NAME \
            --region $REGION \
            --query 'Environments[0].Status' \
            --output text 2>/dev/null || echo "Unknown")
        
        HEALTH=$(aws elasticbeanstalk describe-environments \
            --application-names $APP_NAME \
            --environment-names $ENV_NAME \
            --region $REGION \
            --query 'Environments[0].Health' \
            --output text 2>/dev/null || echo "Unknown")
        
        echo "Status: $STATUS, Health: $HEALTH"
        
        if [[ "$STATUS" == "Ready" ]] && [[ "$HEALTH" == "Green" ]]; then
            log_info "Deployment completed successfully!"
            break
        elif [[ "$STATUS" == "Updating" ]] || [[ "$STATUS" == "Launching" ]]; then
            log_info "Deployment in progress... waiting 30 seconds"
            sleep 30
        else
            log_warn "Deployment status: $STATUS, Health: $HEALTH"
            log_warn "Waiting 30 seconds to check again..."
            sleep 30
        fi
    done
    
    # Get the environment URL
    ENV_URL=$(aws elasticbeanstalk describe-environments \
        --application-names $APP_NAME \
        --environment-names $ENV_NAME \
        --region $REGION \
        --query 'Environments[0].CNAME' \
        --output text)
    
    log_info "Application is available at: http://$ENV_URL"
}

# Cleanup
cleanup() {
    log_info "Cleaning up temporary files..."
    rm -f gosrt-deployment.zip
    log_info "Cleanup completed."
}

# Main execution
main() {
    log_info "Starting GOSRT deployment process..."
    
    check_prerequisites
    build_application
    create_deployment_package
    upload_to_s3
    deploy_to_eb
    monitor_deployment
    cleanup
    
    log_info "🎉 GOSRT deployment completed successfully!"
}

# Run main function
main "$@"