# Step-by-Step RDS Setup for Existing AWS Account

## Overview

This guide will help you set up Amazon RDS PostgreSQL in your existing AWS account that currently has EC2 instances. You don't need to create a new account - we'll integrate RDS with your existing infrastructure.

## Prerequisites

1. **AWS CLI installed and configured**
2. **Existing AWS account with EC2 instances**
3. **Administrative access to AWS account**
4. **Basic understanding of AWS services**

## Step 1: Assess Current Infrastructure

### 1.1 Check Your Current AWS Setup

Run this script to understand your current infrastructure:

```bash
# Run the setup check script
./check-aws-setup.sh
```

This will show you:
- Existing EC2 instances
- Current VPCs and subnets
- Security groups
- Any existing database services

### 1.2 Identify Your VPC Strategy

**Option A: Use Existing VPC** (Recommended)
- If you have a VPC with public and private subnets
- More secure and integrated approach

**Option B: Create New VPC**
- If your current setup is in default VPC
- Better security isolation

## Step 2: Create RDS Subnet Group

### 2.1 Create Private Subnets (if needed)

If you don't have private subnets, create them:

```bash
# Get your VPC ID
VPC_ID=$(aws ec2 describe-vpcs --query 'VPCs[?IsDefault==`false`].VpcId' --output text | head -1)

echo "Using VPC ID: $VPC_ID"

# Create private subnets in different availability zones
aws ec2 create-subnet \
  --vpc-id $VPC_ID \
  --cidr-block 10.0.3.0/24 \
  --availability-zone us-east-1a \
  --tag-specifications 'ResourceType=subnet,Tags=[{Key=Name,Value=gosrt-private-subnet-1a}]'

aws ec2 create-subnet \
  --vpc-id $VPC_ID \
  --cidr-block 10.0.4.0/24 \
  --availability-zone us-east-1b \
  --tag-specifications 'ResourceType=subnet,Tags=[{Key=Name,Value=gosrt-private-subnet-1b}]'
```

### 2.2 Create RDS Subnet Group

```bash
# Create RDS subnet group
aws rds create-db-subnet-group \
  --db-subnet-group-name gosrt-db-subnet-group \
  --db-subnet-group-description "Subnet group for GOSRT RDS database" \
  --subnet-ids subnet-1a-id subnet-1b-id
```

## Step 3: Create Security Groups

### 3.1 Create RDS Security Group

```bash
# Create security group for RDS
SG_ID=$(aws ec2 create-security-group \
  --group-name gosrt-rds-sg \
  --description "Security group for GOSRT RDS database" \
  --vpc-id $VPC_ID \
  --query 'GroupId' \
  --output text)

echo "Created RDS Security Group: $SG_ID"

# Allow access from EC2 instances
aws ec2 authorize-security-group-ingress \
  --group-id $SG_ID \
  --protocol tcp \
  --port 5432 \
  --source-group your-ec2-security-group-id
```

### 3.2 Create ElastiCache Security Group

```bash
# Create security group for ElastiCache
REDIS_SG_ID=$(aws ec2 create-security-group \
  --group-name gosrt-redis-sg \
  --description "Security group for GOSRT Redis cluster" \
  --vpc-id $VPC_ID \
  --query 'GroupId' \
  --output text)

echo "Created Redis Security Group: $REDIS_SG_ID"

# Allow access from EC2 instances
aws ec2 authorize-security-group-ingress \
  --group-id $REDIS_SG_ID \
  --protocol tcp \
  --port 6379 \
  --source-group your-ec2-security-group-id
```

## Step 4: Create RDS Parameter Group

```bash
# Create RDS parameter group for PostgreSQL
aws rds create-db-parameter-group \
  --db-parameter-group-name gosrt-postgres-params \
  --db-parameter-group-family postgres15 \
  --description "Parameter group for GOSRT PostgreSQL database"
```

## Step 5: Create RDS Database

### 5.1 Create the Database Instance

```bash
# Create RDS PostgreSQL instance
aws rds create-db-instance \
  --db-instance-identifier gosrt-prod-db \
  --db-instance-class db.t3.medium \
  --engine postgres \
  --engine-version 15.7 \
  --master-username gosrt_admin \
  --master-user-password YourSecurePassword123! \
  --allocated-storage 100 \
  --storage-type gp3 \
  --storage-encrypted \
  --vpc-security-group-ids $SG_ID \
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
```

### 5.2 Wait for RDS Instance to be Available

```bash
# Wait for RDS instance to be available
echo "Waiting for RDS instance to be available..."
aws rds wait db-instance-available --db-instance-identifier gosrt-prod-db

echo "RDS instance is now available!"
```

## Step 6: Create ElastiCache Redis Cluster

### 6.1 Create Redis Subnet Group

```bash
# Create Redis subnet group
aws elasticache create-subnet-group \
  --subnet-group-name gosrt-redis-subnet-group \
  --subnet-group-description "Subnet group for GOSRT Redis cluster" \
  --subnet-ids subnet-1a-id subnet-1b-id
```

### 6.2 Create Redis Parameter Group

```bash
# Create Redis parameter group
aws elasticache create-parameter-group \
  --cache-parameter-group-family redis7 \
  --cache-parameter-group-name gosrt-redis-params \
  --description "Parameter group for GOSRT Redis cluster"
```

### 6.3 Create Redis Cluster

```bash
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
  --auth-token YourSecureRedisToken123! \
  --cache-subnet-group-name gosrt-redis-subnet-group \
  --cache-parameter-group-name gosrt-redis-params \
  --security-group-ids $REDIS_SG_ID \
  --snapshot-retention-limit 7 \
  --snapshot-window "06:00-07:00" \
  --maintenance-window "sun:07:00-sun:08:00" \
  --notification-topic-arn your-sns-topic-arn \
  --tags Key=Name,Value=gosrt-redis-cluster Key=Environment,Value=production
```

### 6.4 Wait for Redis Cluster to be Available

```bash
# Wait for Redis cluster to be available
echo "Waiting for Redis cluster to be available..."
aws elasticache wait replication-group-available --replication-group-id gosrt-redis-cluster

echo "Redis cluster is now available!"
```

## Step 7: Get Connection Information

### 7.1 Get RDS Endpoint

```bash
# Get RDS endpoint
RDS_ENDPOINT=$(aws rds describe-db-instances \
  --db-instance-identifier gosrt-prod-db \
  --query 'DBInstances[0].Endpoint.Address' \
  --output text)

RDS_PORT=$(aws rds describe-db-instances \
  --db-instance-identifier gosrt-prod-db \
  --query 'DBInstances[0].Endpoint.Port' \
  --output text)

echo "RDS Endpoint: $RDS_ENDPOINT:$RDS_PORT"
```

### 7.2 Get Redis Endpoint

```bash
# Get Redis endpoint
REDIS_ENDPOINT=$(aws elasticache describe-replication-groups \
  --replication-group-id gosrt-redis-cluster \
  --query 'ReplicationGroups[0].PrimaryEndPoint.Address' \
  --output text)

REDIS_PORT=$(aws elasticache describe-replication-groups \
  --replication-group-id gosrt-redis-cluster \
  --query 'ReplicationGroups[0].PrimaryEndPoint.Port' \
  --output text)

echo "Redis Endpoint: $REDIS_ENDPOINT:$REDIS_PORT"
```

## Step 8: Configure Environment Variables

### 8.1 Update Your Environment Configuration

```bash
# Create environment configuration
cat > .env.production << EOF
# Database Configuration
DATABASE_URL=postgresql://gosrt_admin:YourSecurePassword123!@$RDS_ENDPOINT:$RDS_PORT/gosrt_db

# Redis Configuration
REDIS_URL=redis://:YourSecureRedisToken123!@$REDIS_ENDPOINT:$REDIS_PORT

# Application Configuration
NODE_ENV=production
PORT=8080
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your-nextauth-secret-here

# AI/ML Configuration
ZAI_API_KEY=your-zai-api-key-here

# Security Configuration
ENCRYPTION_KEY=your-encryption-key-here
JWT_SECRET=your-jwt-secret-here
EOF

echo "Environment configuration created at .env.production"
```

## Step 9: Test Database Connection

### 9.1 Test RDS Connection

```bash
# Install PostgreSQL client if not already installed
# On Ubuntu/Debian:
sudo apt-get update
sudo apt-get install postgresql-client

# Test connection to RDS
psql -h $RDS_ENDPOINT -p $RDS_PORT -U gosrt_admin -d postgres -c "SELECT version();"

# You'll be prompted for the password: YourSecurePassword123!
```

### 9.2 Test Redis Connection

```bash
# Install Redis client if not already installed
# On Ubuntu/Debian:
sudo apt-get install redis-tools

# Test connection to Redis
redis-cli -h $REDIS_ENDPOINT -p $REDIS_PORT -a YourSecureRedisToken123! ping

# Should return: PONG
```

## Step 10: Create Database and User

### 10.1 Connect to RDS and Create Database

```bash
# Connect to RDS
psql -h $RDS_ENDPOINT -p $RDS_PORT -U gosrt_admin -d postgres

# Run these SQL commands:
CREATE DATABASE gosrt_db;
CREATE USER gosrt_app WITH PASSWORD 'YourAppPassword123!';
GRANT ALL PRIVILEGES ON DATABASE gosrt_db TO gosrt_app;
GRANT ALL ON SCHEMA public TO gosrt_app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO gosrt_app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO gosrt_app;

# Exit psql
\q
```

### 10.2 Update Environment Variables

```bash
# Update DATABASE_URL with application user
sed -i "s|gosrt_admin:YourSecurePassword123!|gosrt_app:YourAppPassword123!|g" .env.production

echo "Updated environment variables with application user"
```

## Step 11: Run Prisma Migrations

### 11.1 Update Prisma Schema

Make sure your `prisma/schema.prisma` is configured for PostgreSQL:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

### 11.2 Run Migrations

```bash
# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate

# Seed database (if you have seed data)
npm run db:seed
```

## Step 12: Update Application Configuration

### 12.1 Update Server Configuration

Make sure your `server-production.ts` uses the correct database URL:

```typescript
// Update the database connection
const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
  errorFormat: 'minimal',
});
```

### 12.2 Test Application Locally

```bash
# Load production environment
export $(cat .env.production | xargs)

# Start application
npm run dev

# Test the application
curl http://localhost:8080/api/health
```

## Step 13: Deploy to Elastic Beanstalk

### 13.1 Initialize Elastic Beanstalk

```bash
# Initialize Elastic Beanstalk
eb init -p "Node.js 18 running on 64bit Amazon Linux 2" gosrt-regulatory-dsl

# Create environment
eb create production \
  --single \
  --instance-type t3.medium \
  --cname gosrt-regulatory-dsl
```

### 13.2 Deploy Application

```bash
# Deploy to Elastic Beanstalk
eb deploy production

# Monitor deployment
eb health
eb events
```

## Step 14: Final Testing

### 14.1 Test Production Application

```bash
# Get Elastic Beanstalk URL
EB_URL=$(eb status production | grep CNAME | awk '{print $2}')

# Test health endpoint
curl https://$EB_URL/api/health

# Test main page
curl https://$EB_URL
```

### 14.2 Test Database Operations

```bash
# Test database connectivity through application
curl https://$EB_URL/api/dsl-rules

# Test WebSocket connection
# Use a WebSocket client to test real-time features
```

## Troubleshooting

### Common Issues

1. **RDS Connection Timeout**
   ```bash
   # Check security group rules
   aws ec2 describe-security-groups --group-ids $SG_ID
   
   # Check RDS status
   aws rds describe-db-instances --db-instance-identifier gosrt-prod-db
   ```

2. **Redis Connection Issues**
   ```bash
   # Check Redis security group
   aws ec2 describe-security-groups --group-ids $REDIS_SG_ID
   
   # Check Redis status
   aws elasticache describe-replication-groups --replication-group-id gosrt-redis-cluster
   ```

3. **Application Won't Start**
   ```bash
   # Check Elastic Beanstalk logs
   eb logs
   
   # Check environment variables
   eb printenv
   ```

### Emergency Rollback

```bash
# If something goes wrong, you can delete the RDS instance
aws rds delete-db-instance \
  --db-instance-identifier gosrt-prod-db \
  --skip-final-snapshot

# Delete Redis cluster
aws elasticache delete-replication-group \
  --replication-group-id gosrt-redis-cluster \
  --retain-primary-cluster false
```

## Success Criteria

- [ ] RDS PostgreSQL instance is running and accessible
- [ ] Redis cluster is running and accessible
- [ ] Application connects to database successfully
- [ ] All API endpoints are working
- [ ] WebSocket connections are functional
- [ ] Application is deployed to Elastic Beanstalk
- [ ] Health checks are passing

---

**Important Notes:**
1. Replace all placeholder passwords with your own secure passwords
2. Update the region codes if you're not using us-east-1
3. Make sure your EC2 instances can communicate with RDS and Redis
4. Test everything in a development environment before production
5. Keep your passwords and credentials secure

This setup provides a secure, scalable foundation for your GOSRT Regulatory Compliance DSL system with RDS PostgreSQL and Redis caching.