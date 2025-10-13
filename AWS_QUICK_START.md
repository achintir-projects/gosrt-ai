# AWS Quick Start Guide for GOSRT Regulatory Compliance DSL System

## Overview

This guide provides a quick start for deploying the GOSRT Regulatory Compliance DSL system to AWS. Follow these steps to get your system up and running in production.

## Prerequisites

### 1. AWS Account Setup
- **AWS Account**: Create or use an existing AWS account
- **AWS CLI**: Install and configure AWS CLI
- **IAM User**: Create an IAM user with appropriate permissions

```bash
# Install AWS CLI
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install

# Configure AWS CLI
aws configure
```

### 2. Required IAM Permissions
Your IAM user needs these permissions:
- **Elastic Beanstalk**: Full access
- **RDS**: Full access
- **ElastiCache**: Full access
- **S3**: Full access
- **CloudWatch**: Full access
- **Route 53**: Full access
- **Certificate Manager**: Full access

### 3. Domain and SSL
- **Domain Name**: Registered domain name
- **Route 53**: Hosted zone configured
- **SSL Certificate**: Requested via AWS Certificate Manager

## Quick Deployment Steps

### Step 1: Clone and Prepare Repository
```bash
# Clone the repository
git clone <your-repository-url>
cd gosrt-regulatory-dsl

# Install dependencies
npm install

# Build the application
npm run build

# Generate Prisma client
npm run db:generate
```

### Step 2: Configure Environment Variables
```bash
# Copy the production environment template
cp .env.production .env.local

# Edit the environment variables
nano .env.local
```

**Required Environment Variables:**
```bash
# Application
NODE_ENV=production
PORT=8080

# Database
DATABASE_URL=postgresql://username:password@rds-endpoint:5432/gosrt_db

# Redis
REDIS_URL=redis://redis-endpoint:6379

# NextAuth
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your-secret-key

# AI/ML
ZAI_API_KEY=your-zai-api-key

# AWS
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_REGION=us-east-1
```

### Step 3: Initialize Elastic Beanstalk
```bash
# Initialize Elastic Beanstalk
eb init -p "Node.js 18 running on 64bit Amazon Linux 2" gosrt-regulatory-dsl

# Create environment
eb create production \
  --single \
  --instance-type t3.medium \
  --database \
  --database.engine postgres \
  --database.instance db.t3.medium \
  --database.size 100 \
  --database.version 15.7 \
  --cname gosrt-regulatory-dsl
```

### Step 4: Deploy Application
```bash
# Deploy to Elastic Beanstalk
eb deploy production

# Monitor deployment
eb health
eb events
```

### Step 5: Configure Database
```bash
# SSH into the instance
eb ssh

# Run database migrations
cd /var/app/current
npm run db:migrate

# Run database seed
npm run db:seed

# Exit SSH
exit
```

### Step 6: Set Up Custom Domain
```bash
# Get Elastic Beanstalk URL
EB_URL=$(eb status production | grep CNAME | awk '{print $2}')

# Create Route 53 record
aws route53 change-resource-record-sets \
  --hosted-zone-id YOUR_HOSTED_ZONE_ID \
  --change-batch '{
    "Changes": [
      {
        "Action": "CREATE",
        "ResourceRecordSet": {
          "Name": "your-domain.com",
          "Type": "CNAME",
          "TTL": 300,
          "ResourceRecords": [
            {
              "Value": "'$EB_URL'"
            }
          ]
        }
      }
    ]
  }'
```

### Step 7: Configure SSL
```bash
# Load balancer configuration
eb config

# Add SSL certificate ID to the configuration
# Find the SSL certificate ID in AWS Certificate Manager
# Add: SSLCertificateId: arn:aws:acm:region:account:certificate/certificate-id

# Save and apply changes
```

### Step 8: Test Deployment
```bash
# Test health endpoint
curl https://your-domain.com/api/health

# Test main page
curl https://your-domain.com

# Test WebSocket connection
# Use a WebSocket client to test real-time features
```

## Post-Deployment Configuration

### 1. Set Up Monitoring
```bash
# Create CloudWatch dashboard
aws cloudwatch put-dashboard \
  --dashboard-name GOSRT-Monitoring \
  --dashboard-body file://monitoring/cloudwatch-dashboard.json

# Create CloudWatch alarms
aws cloudwatch put-metric-alarm \
  --alarm-name GOSRT-High-CPU \
  --alarm-description "High CPU utilization" \
  --metric-name CPUUtilization \
  --namespace AWS/EC2 \
  --statistic Average \
  --period 300 \
  --threshold 80 \
  --comparison-operator GreaterThanThreshold \
  --evaluation-periods 2 \
  --alarm-actions arn:aws:sns:region:account:notification-topic
```

### 2. Configure Backups
```bash
# Create RDS backup
aws rds create-db-snapshot \
  --db-instance-identifier gosrt-prod-db \
  --db-snapshot-identifier gosrt-backup-$(date +%Y%m%d)

# Create S3 backup policy
aws s3api put-bucket-lifecycle-configuration \
  --bucket your-bucket-name \
  --lifecycle-configuration '{
    "Rules": [
      {
        "ID": "DeleteOldVersions",
        "Status": "Enabled",
        "NoncurrentVersionExpirationInDays": 30
      }
    ]
  }'
```

### 3. Set Up Security
```bash
# Create WAF web ACL
aws wafv2 create-web-acl \
  --name GOSRT-WebACL \
  --scope REGIONAL \
  --default-action Allow={} \
  --visibility-config SampledRequestsEnabled=true,CloudWatchMetricsEnabled=true,MetricName=GOSRT-WebACL \
  --rules file://security/waf-rules.json

# Create security group rules
aws ec2 authorize-security-group-ingress \
  --group-id your-security-group-id \
  --protocol tcp \
  --port 443 \
  --cidr 0.0.0.0/0
```

## Verification Checklist

### 1. Application Health
- [ ] Application loads at https://your-domain.com
- [ ] All API endpoints respond correctly
- [ ] WebSocket connections work
- [ ] Database operations function properly

### 2. Security Verification
- [ ] HTTPS is enforced
- [ ] Security headers are present
- [ ] WAF rules are active
- [ ] Database connections are encrypted

### 3. Performance Verification
- [ ] Page load times are acceptable
- [ ] API response times are good
- [ ] Database queries are efficient
- [ ] Auto-scaling is working

### 4. Monitoring Verification
- [ ] CloudWatch metrics are collecting
- [ ] Alarms are configured
- [ ] Logs are being collected
- [ ] Notifications are working

## Troubleshooting

### Common Issues

1. **Application Won't Start**
   ```bash
   # Check logs
   eb logs
   
   # Check health
   eb health
   
   # SSH into instance
   eb ssh
   ```

2. **Database Connection Issues**
   ```bash
   # Check RDS status
   aws rds describe-db-instances --db-instance-identifier gosrt-prod-db
   
   # Check security groups
   aws ec2 describe-security-groups --group-ids your-security-group-id
   ```

3. **SSL Certificate Issues**
   ```bash
   # Check certificate status
   aws acm describe-certificate --certificate-arn your-certificate-arn
   
   # Check load balancer listeners
   aws elb describe-load-balancers --load-balancer-names your-load-balancer
   ```

4. **Performance Issues**
   ```bash
   # Check CloudWatch metrics
   aws cloudwatch get-metric-statistics \
     --metric-name CPUUtilization \
     --namespace AWS/EC2 \
     --statistics Average \
     --period 300 \
     --start-time $(date -d '1 hour ago' --iso-8601) \
     --end-time $(date --iso-8601)
   ```

### Emergency Procedures

1. **Rollback Deployment**
   ```bash
   # List previous versions
   eb events
   
   # Rollback to previous version
   eb deploy --version previous-version-id
   ```

2. **Emergency Database Restore**
   ```bash
   # Restore from snapshot
   aws rds restore-db-instance-from-db-snapshot \
     --db-instance-identifier gosrt-prod-db-restored \
     --db-snapshot-identifier your-snapshot-id
   
   # Update application configuration
   eb config
   ```

3. **Emergency Security Lockdown**
   ```bash
   # Block all traffic except your IP
   aws ec2 revoke-security-group-ingress \
     --group-id your-security-group-id \
     --protocol tcp \
     --port 443 \
     --cidr 0.0.0.0/0
   
   aws ec2 authorize-security-group-ingress \
     --group-id your-security-group-id \
     --protocol tcp \
     --port 443 \
     --cidr your-ip-address/32
   ```

## Cost Optimization

### 1. Right-Sizing Resources
```bash
# Check current instance size
aws ec2 describe-instances --instance-ids your-instance-id

# Modify instance size if needed
aws ec2 modify-instance-attribute \
  --instance-id your-instance-id \
  --instance-type '{"Value": "t3.medium"}'
```

### 2. Enable Reserved Instances
```bash
# Purchase reserved instances
aws ec2 purchase-reserved-instances-offering \
  --reserved-instances-offering-id your-offering-id \
  --instance-count 1
```

### 3. Optimize Storage
```bash
# Enable S3 lifecycle policies
aws s3api put-bucket-lifecycle-configuration \
  --bucket your-bucket-name \
  --lifecycle-configuration file://storage/s3-lifecycle.json
```

## Next Steps

1. **Monitor Performance**: Keep an eye on CloudWatch metrics
2. **Set Up Alerts**: Configure CloudWatch alarms for critical metrics
3. **Test Backup and Recovery**: Regularly test your backup procedures
4. **Review Security**: Conduct regular security audits
5. **Optimize Costs**: Monitor and optimize your AWS spending

## Support

If you encounter any issues:
1. Check the AWS Elastic Beanstalk documentation
2. Review CloudWatch logs
3. Contact AWS support
4. Consult the troubleshooting section above

---

**Note**: This quick start guide provides a basic deployment. For production use, ensure you follow the comprehensive AWS Deployment Guide and complete the full deployment checklist.