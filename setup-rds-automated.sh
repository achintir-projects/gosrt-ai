#!/bin/bash

# Automated RDS Setup Script for Existing AWS Account
# This script will set up RDS PostgreSQL and ElastiCache Redis in your existing AWS account

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
AWS_REGION=${AWS_REGION:-"us-east-1"}
VPC_ID=""
DB_PASSWORD="YourSecurePassword123!"
REDIS_PASSWORD="YourSecureRedisToken123!"
APP_PASSWORD="YourAppPassword123!"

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

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check prerequisites
check_prerequisites() {
    print_status "Checking prerequisites..."
    
    # Check AWS CLI
    if ! command_exists aws; then
        print_error "AWS CLI is not installed. Please install it first."
        exit 1
    fi
    
    # Check AWS credentials
    if ! aws sts get-caller-identity &> /dev/null; then
        print_error "AWS credentials not configured. Please run 'aws configure'."
        exit 1
    fi
    
    # Check PostgreSQL client
    if ! command_exists psql; then
        print_warning "PostgreSQL client not found. You may need to install it to test connections."
    fi
    
    # Check Redis client
    if ! command_exists redis-cli; then
        print_warning "Redis client not found. You may need to install it to test connections."
    fi
    
    print_status "Prerequisites check completed."
}

# Get VPC ID
get_vpc_id() {
    print_status "Getting VPC ID..."
    
    # Try to get non-default VPC first
    VPC_ID=$(aws ec2 describe-vpcs --query 'VPCs[?IsDefault==`false`].VpcId' --output text | head -1)
    
    if [ -z "$VPC_ID" ]; then
        # Use default VPC if no non-default VPCs exist
        VPC_ID=$(aws ec2 describe-vpcs --query 'VPCs[?IsDefault==`true`].VpcId' --output text | head -1)
        print_warning "Using default VPC: $VPC_ID"
    else
        print_status "Using VPC: $VPC_ID"
    fi
    
    if [ -z "$VPC_ID" ]; then
        print_error "No VPC found. Please create a VPC first."
        exit 1
    fi
}

# Create subnets
create_subnets() {
    print_status "Creating subnets..."
    
    # Get availability zones
    AZ1=$(aws ec2 describe-availability-zones --query 'AvailabilityZones[0].ZoneName' --output text)
    AZ2=$(aws ec2 describe-availability-zones --query 'AvailabilityZones[1].ZoneName' --output text)
    
    print_status "Using availability zones: $AZ1, $AZ2"
    
    # Create private subnets
    SUBNET1_ID=$(aws ec2 create-subnet \
        --vpc-id $VPC_ID \
        --cidr-block 10.0.3.0/24 \
        --availability-zone $AZ1 \
        --tag-specifications 'ResourceType=subnet,Tags=[{Key=Name,Value=gosrt-private-subnet-1a}]' \
        --query 'Subnet.SubnetId' \
        --output text)
    
    SUBNET2_ID=$(aws ec2 create-subnet \
        --vpc-id $VPC_ID \
        --cidr-block 10.0.4.0/24 \
        --availability-zone $AZ2 \
        --tag-specifications 'ResourceType=subnet,Tags=[{Key=Name,Value=gosrt-private-subnet-1b}]' \
        --query 'Subnet.SubnetId' \
        --output text)
    
    print_status "Created subnets: $SUBNET1_ID, $SUBNET2_ID"
    
    # Wait for subnets to be available
    sleep 10
}

# Create security groups
create_security_groups() {
    print_status "Creating security groups..."
    
    # Get EC2 security group (assuming it exists)
    EC2_SG_ID=$(aws ec2 describe-security-groups \
        --query 'SecurityGroups[?contains(GroupName, `default`) == `false`].GroupId' \
        --output text | head -1)
    
    if [ -z "$EC2_SG_ID" ]; then
        print_warning "No existing EC2 security group found. Creating a new one..."
        EC2_SG_ID=$(aws ec2 create-security-group \
            --group-name gosrt-ec2-sg \
            --description "Security group for EC2 instances" \
            --vpc-id $VPC_ID \
            --query 'GroupId' \
            --output text)
        
        # Allow SSH and HTTP/HTTPS
        aws ec2 authorize-security-group-ingress \
            --group-id $EC2_SG_ID \
            --protocol tcp \
            --port 22 \
            --cidr 0.0.0.0/0
        
        aws ec2 authorize-security-group-ingress \
            --group-id $EC2_SG_ID \
            --protocol tcp \
            --port 80 \
            --cidr 0.0.0.0/0
        
        aws ec2 authorize-security-group-ingress \
            --group-id $EC2_SG_ID \
            --protocol tcp \
            --port 443 \
            --cidr 0.0.0.0/0
    fi
    
    # Create RDS security group
    RDS_SG_ID=$(aws ec2 create-security-group \
        --group-name gosrt-rds-sg \
        --description "Security group for RDS database" \
        --vpc-id $VPC_ID \
        --query 'GroupId' \
        --output text)
    
    # Allow access from EC2 security group
    aws ec2 authorize-security-group-ingress \
        --group-id $RDS_SG_ID \
        --protocol tcp \
        --port 5432 \
        --source-group $EC2_SG_ID
    
    # Create Redis security group
    REDIS_SG_ID=$(aws ec2 create-security-group \
        --group-name gosrt-redis-sg \
        --description "Security group for Redis cluster" \
        --vpc-id $VPC_ID \
        --query 'GroupId' \
        --output text)
    
    # Allow access from EC2 security group
    aws ec2 authorize-security-group-ingress \
        --group-id $REDIS_SG_ID \
        --protocol tcp \
        --port 6379 \
        --source-group $EC2_SG_ID
    
    print_status "Created security groups:"
    print_status "  EC2 SG: $EC2_SG_ID"
    print_status "  RDS SG: $RDS_SG_ID"
    print_status "  Redis SG: $REDIS_SG_ID"
}

# Create RDS subnet group
create_rds_subnet_group() {
    print_status "Creating RDS subnet group..."
    
    aws rds create-db-subnet-group \
        --db-subnet-group-name gosrt-db-subnet-group \
        --db-subnet-group-description "Subnet group for GOSRT RDS database" \
        --subnet-ids $SUBNET1_ID $SUBNET2_ID
    
    print_status "Created RDS subnet group: gosrt-db-subnet-group"
}

# Create RDS parameter group
create_rds_parameter_group() {
    print_status "Creating RDS parameter group..."
    
    aws rds create-db-parameter-group \
        --db-parameter-group-name gosrt-postgres-params \
        --db-parameter-group-family postgres15 \
        --description "Parameter group for GOSRT PostgreSQL database"
    
    print_status "Created RDS parameter group: gosrt-postgres-params"
}

# Create RDS database
create_rds_database() {
    print_status "Creating RDS database..."
    
    aws rds create-db-instance \
        --db-instance-identifier gosrt-prod-db \
        --db-instance-class db.t3.medium \
        --engine postgres \
        --engine-version 15.7 \
        --master-username gosrt_admin \
        --master-user-password "$DB_PASSWORD" \
        --allocated-storage 100 \
        --storage-type gp3 \
        --storage-encrypted \
        --vpc-security-group-ids $RDS_SG_ID \
        --db-subnet-group-name gosrt-db-subnet-group \
        --db-parameter-group-name gosrt-postgres-params \
        --backup-retention-period 7 \
        --multi-az \
        --publicly-accessible false \
        --deletion-protection \
        --enable-performance-insights \
        --performance-insights-retention-period 7 \
        --monitoring-interval 60 \
        --monitoring-role-arn arn:aws:iam::aws:policy/service-role/AmazonRDSEnhancedMonitoringRole \
        --tags Key=Name,Value=gosrt-prod-db Key=Environment,Value=production
    
    print_status "RDS database creation initiated. Waiting for it to become available..."
    
    # Wait for RDS instance to be available
    aws rds wait db-instance-available --db-instance-identifier gosrt-prod-db
    
    print_status "RDS database is now available!"
}

# Create Redis cluster
create_redis_cluster() {
    print_status "Creating Redis cluster..."
    
    # Create Redis subnet group
    aws elasticache create-subnet-group \
        --subnet-group-name gosrt-redis-subnet-group \
        --subnet-group-description "Subnet group for GOSRT Redis cluster" \
        --subnet-ids $SUBNET1_ID $SUBNET2_ID
    
    # Create Redis parameter group
    aws elasticache create-parameter-group \
        --cache-parameter-group-family redis7 \
        --cache-parameter-group-name gosrt-redis-params \
        --description "Parameter group for GOSRT Redis cluster"
    
    # Create Redis cluster
    aws elasticache create-replication-group \
        --replication-group-id gosrt-redis-cluster \
        --replication-group-description "Redis cluster for GOSRT application" \
        --node-type cache.t3.micro \
        --engine redis \
        --engine-version 7.1 \
        --num-cache-clusters 1 \
        --automatic-failover-enabled \
        --multi-az-enabled \
        --at-rest-encryption-enabled \
        --transit-encryption-enabled \
        --auth-token "$REDIS_PASSWORD" \
        --cache-subnet-group-name gosrt-redis-subnet-group \
        --cache-parameter-group-name gosrt-redis-params \
        --security-group-ids $REDIS_SG_ID \
        --snapshot-retention-limit 7 \
        --snapshot-window "06:00-07:00" \
        --maintenance-window "sun:07:00-sun:08:00"
    
    print_status "Redis cluster creation initiated. Waiting for it to become available..."
    
    # Wait for Redis cluster to be available
    aws elasticache wait replication-group-available --replication-group-id gosrt-redis-cluster
    
    print_status "Redis cluster is now available!"
}

# Get connection information
get_connection_info() {
    print_status "Getting connection information..."
    
    # Get RDS endpoint
    RDS_ENDPOINT=$(aws rds describe-db-instances \
        --db-instance-identifier gosrt-prod-db \
        --query 'DBInstances[0].Endpoint.Address' \
        --output text)
    
    RDS_PORT=$(aws rds describe-db-instances \
        --db-instance-identifier gosrt-prod-db \
        --query 'DBInstances[0].Endpoint.Port' \
        --output text)
    
    # Get Redis endpoint
    REDIS_ENDPOINT=$(aws elasticache describe-replication-groups \
        --replication-group-id gosrt-redis-cluster \
        --query 'ReplicationGroups[0].PrimaryEndPoint.Address' \
        --output text)
    
    REDIS_PORT=$(aws elasticache describe-replication-groups \
        --replication-group-id gosrt-redis-cluster \
        --query 'ReplicationGroups[0].PrimaryEndPoint.Port' \
        --output text)
    
    print_status "Connection Information:"
    print_status "  RDS Endpoint: $RDS_ENDPOINT:$RDS_PORT"
    print_status "  Redis Endpoint: $REDIS_ENDPOINT:$REDIS_PORT"
}

# Create environment configuration
create_environment_config() {
    print_status "Creating environment configuration..."
    
    cat > .env.production << EOF
# Database Configuration
DATABASE_URL=postgresql://gosrt_admin:$DB_PASSWORD@$RDS_ENDPOINT:$RDS_PORT/gosrt_db

# Redis Configuration
REDIS_URL=redis://:$REDIS_PASSWORD@$REDIS_ENDPOINT:$REDIS_PORT

# Application Configuration
NODE_ENV=production
PORT=8080
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=$(openssl rand -base64 32)

# AI/ML Configuration
ZAI_API_KEY=your-zai-api-key-here

# Security Configuration
ENCRYPTION_KEY=$(openssl rand -base64 32)
JWT_SECRET=$(openssl rand -base64 32)

# AWS Configuration
AWS_ACCESS_KEY_ID=your-aws-access-key
AWS_SECRET_ACCESS_KEY=your-aws-secret-key
AWS_REGION=$AWS_REGION
ASSETS_BUCKET=gosrt-assets-$(date +%s)
SSL_CERTIFICATE_ID=your-ssl-certificate-id

# Monitoring Configuration
NOTIFICATION_EMAIL=your-monitoring-email
LOG_LEVEL=info
EOF
    
    print_status "Environment configuration created at .env.production"
}

# Test connections
test_connections() {
    print_status "Testing connections..."
    
    # Test RDS connection
    if command_exists psql; then
        print_status "Testing RDS connection..."
        if psql -h $RDS_ENDPOINT -p $RDS_PORT -U gosrt_admin -d postgres -c "SELECT version();" >/dev/null 2>&1; then
            print_status "RDS connection successful!"
        else
            print_error "RDS connection failed. Please check security groups and network settings."
        fi
    else
        print_warning "PostgreSQL client not found. Skipping RDS connection test."
    fi
    
    # Test Redis connection
    if command_exists redis-cli; then
        print_status "Testing Redis connection..."
        if redis-cli -h $REDIS_ENDPOINT -p $REDIS_PORT -a "$REDIS_PASSWORD" ping >/dev/null 2>&1; then
            print_status "Redis connection successful!"
        else
            print_error "Redis connection failed. Please check security groups and network settings."
        fi
    else
        print_warning "Redis client not found. Skipping Redis connection test."
    fi
}

# Create database and user
create_database_user() {
    print_status "Creating database and user..."
    
    if command_exists psql; then
        # Create database and user
        psql -h $RDS_ENDPOINT -p $RDS_PORT -U gosrt_admin -d postgres << EOF
CREATE DATABASE gosrt_db;
CREATE USER gosrt_app WITH PASSWORD '$APP_PASSWORD';
GRANT ALL PRIVILEGES ON DATABASE gosrt_db TO gosrt_app;
GRANT ALL ON SCHEMA public TO gosrt_app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO gosrt_app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO gosrt_app;
EOF
        
        # Update environment configuration with application user
        sed -i "s|gosrt_admin:$DB_PASSWORD|gosrt_app:$APP_PASSWORD|g" .env.production
        
        print_status "Database and user created successfully!"
        print_status "Updated environment configuration with application user."
    else
        print_warning "PostgreSQL client not found. Skipping database and user creation."
        print_warning "You'll need to create the database and user manually."
    fi
}

# Main function
main() {
    print_status "Starting automated RDS setup..."
    
    check_prerequisites
    get_vpc_id
    create_subnets
    create_security_groups
    create_rds_subnet_group
    create_rds_parameter_group
    create_rds_database
    create_redis_cluster
    get_connection_info
    create_environment_config
    test_connections
    create_database_user
    
    print_status "RDS setup completed successfully!"
    print_status ""
    print_status "Next steps:"
    print_status "1. Review the .env.production file"
    print_status "2. Update the placeholder values with your actual configuration"
    print_status "3. Run 'npm run db:generate' to generate Prisma client"
    print_status "4. Run 'npm run db:migrate' to run database migrations"
    print_status "5. Deploy to Elastic Beanstalk using 'eb deploy production'"
    print_status ""
    print_status "Important: Save your passwords securely!"
    print_status "  Database Admin Password: $DB_PASSWORD"
    print_status "  Database App Password: $APP_PASSWORD"
    print_status "  Redis Password: $REDIS_PASSWORD"
}

# Run main function
main "$@"