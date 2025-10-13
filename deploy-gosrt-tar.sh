#!/bin/bash

# GOSRT AWS Deployment Script (using tar)
# This script creates a deployment package and uploads it to AWS Elastic Beanstalk

set -e

echo "🚀 Creating GOSRT deployment package for AWS..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

log_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

log_warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Create deployment package directory
PACKAGE_DIR="gosrt-deploy-package"
rm -rf $PACKAGE_DIR
mkdir -p $PACKAGE_DIR

log_info "Creating deployment package..."

# Copy essential files
log_info "Copying application files..."

# Copy built application
cp -r .next $PACKAGE_DIR/
cp -r public $PACKAGE_DIR/

# Copy configuration files
cp package.json $PACKAGE_DIR/
cp package-lock.json $PACKAGE_DIR/
cp Procfile $PACKAGE_DIR/
cp -r .ebextensions $PACKAGE_DIR/
cp Dockerfile $PACKAGE_DIR/

# Copy server files
cp server.ts $PACKAGE_DIR/
cp start-production.ts $PACKAGE_DIR/
cp deployment-init.ts $PACKAGE_DIR/

# Copy Prisma files
cp -r prisma $PACKAGE_DIR/

# Copy database if it exists
if [ -f "db/custom.db" ]; then
    cp db/custom.db $PACKAGE_DIR/
    log_info "Database file copied"
fi

# Create the deployment tar.gz
log_info "Creating deployment archive..."
cd $PACKAGE_DIR
tar -czf ../gosrt-deployment.tar.gz .
cd ..

# Clean up
rm -rf $PACKAGE_DIR

log_info "Deployment package created: gosrt-deployment.tar.gz"

# Check AWS CLI
if ! command -v aws &> /dev/null; then
    log_error "AWS CLI is not installed. Please install it first."
    exit 1
fi

# Check if logged in to AWS
if ! aws sts get-caller-identity &> /dev/null; then
    log_error "Not logged in to AWS. Please run 'aws configure' first."
    exit 1
fi

# Upload to S3 (using a simple bucket name)
S3_BUCKET="gosrt-app-deploy-$(date +%Y%m%d)"
VERSION_LABEL="gosrt-$(date +%Y%m%d-%H%M%S)"

log_info "Uploading to S3..."

# Create bucket if it doesn't exist
if ! aws s3 ls "s3://$S3_BUCKET" 2>&1 | grep -q 'NoSuchBucket'; then
    log_info "Creating S3 bucket: $S3_BUCKET"
    aws s3 mb "s3://$S3_BUCKET" --region us-east-1
fi

# Upload the package
aws s3 cp gosrt-deployment.tar.gz "s3://$S3_BUCKET/$VERSION_LABEL.tar.gz"

log_info "Package uploaded to S3"

# Deploy to Elastic Beanstalk
log_info "Deploying to Elastic Beanstalk environment: gosrt-app-env"

# Create application version
aws elasticbeanstalk create-application-version \
    --application-name gosrt-app \
    --version-label $VERSION_LABEL \
    --source-bundle S3Bucket=$S3_BUCKET,S3Key=$VERSION_LABEL.tar.gz \
    --region us-east-1

# Update environment
aws elasticbeanstalk update-environment \
    --application-name gosrt-app \
    --environment-name gosrt-app-env \
    --version-label $VERSION_LABEL \
    --region us-east-1

log_info "Deployment initiated!"
log_info "Monitor the deployment in AWS Elastic Beanstalk console"
log_info "Environment: gosrt-app-env"
log_info "Version: $VERSION_LABEL"

# Clean up local archive
rm -f gosrt-deployment.tar.gz

log_info "🎉 Deployment process completed!"
log_info "📋 Next steps:"
log_info "1. Monitor deployment status in AWS console"
log_info "2. Set environment variables (DATABASE_URL, REDIS_URL)"
log_info "3. Test the application at the Elastic Beanstalk URL"