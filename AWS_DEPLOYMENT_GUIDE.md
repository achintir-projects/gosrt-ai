# AWS Deployment Guide for GOSRT Regulatory Compliance DSL System

## Overview

This guide provides a comprehensive approach to deploying the GOSRT Regulatory Compliance DSL system to AWS securely. The system is a sophisticated Next.js application with real-time features, database integration, and AI capabilities.

## Architecture Decision

### Recommended Approach: AWS Elastic Beanstalk + Amazon RDS

**Why Elastic Beanstalk?**
- **Simplicity**: Managed platform that handles deployment, scaling, and health monitoring
- **Cost-Effective**: More affordable than ECS for single applications
- **Built-in Features**: Load balancing, auto-scaling, health monitoring, and rolling updates
- **Security**: VPC integration, security groups, and IAM roles
- **Multi-Environment**: Easy to create dev, staging, and production environments

**Why Amazon RDS for PostgreSQL?**
- **Managed Database**: Automatic backups, patching, and scaling
- **Security**: Encryption at rest and in transit, VPC isolation
- **Reliability**: Multi-AZ deployment option for high availability
- **Performance**: Better than SQLite for production workloads

## Infrastructure Components

### 1. AWS Elastic Beanstalk Environment
- **Platform**: Node.js 18+ running on 64bit Amazon Linux 2
- **Instance Type**: t3.medium (minimum) or t3.large for better performance
- **Load Balancer**: Application Load Balancer with HTTPS listeners
- **Auto Scaling**: Min 2 instances, max 6 instances
- **Storage**: 30GB EBS volume (expandable)

### 2. Amazon RDS PostgreSQL
- **Instance Class**: db.t3.medium
- **Storage**: 100GB GP3 storage (auto-scaling enabled)
- **Multi-AZ**: Enabled for high availability
- **Backup**: Daily backups with 7-day retention
- **Encryption**: Enabled for data at rest

### 3. AWS ElastiCache Redis
- **Node Type**: cache.t3.micro
- **Purpose**: Session storage and caching
- **High Availability**: Multi-AZ enabled

### 4. AWS S3
- **Purpose**: Static asset storage, file uploads, backups
- **Encryption**: Server-side encryption enabled
- **Versioning**: Enabled for important assets

### 5. AWS CloudFront
- **Purpose**: CDN for static assets and API caching
- **SSL**: Custom SSL certificate support
- **Caching**: Optimized caching rules for better performance

## Security Configuration

### 1. VPC Design
```
VPC: 10.0.0.0/16
├── Public Subnets (10.0.1.0/24, 10.0.2.0/24)
│   ├── Elastic Beanstalk Load Balancer
│   └── NAT Gateway
├── Private Subnets (10.0.3.0/24, 10.0.4.0/24)
│   ├── Elastic Beanstalk Instances
│   ├── RDS PostgreSQL
│   └── ElastiCache Redis
└── Database Subnets (10.0.5.0/24, 10.0.6.0/24)
    └── RDS PostgreSQL (Multi-AZ)
```

### 2. Security Groups
- **Elastic Beanstalk Security Group**: 
  - Inbound: HTTPS (443) from Load Balancer
  - Outbound: PostgreSQL (5432) to RDS, Redis (6379) to ElastiCache

- **RDS Security Group**:
  - Inbound: PostgreSQL (5432) from Elastic Beanstalk Security Group
  - Outbound: No outbound access

- **ElastiCache Security Group**:
  - Inbound: Redis (6379) from Elastic Beanstalk Security Group
  - Outbound: No outbound access

### 3. IAM Roles
- **Elastic Beanstalk EC2 Role**:
  - S3 read/write access for assets
  - CloudWatch Logs access
  - Systems Manager access for parameter store

- **Elastic Beanstalk Service Role**:
  - Standard Elastic Beanstalk permissions
  - S3 access for deployment packages

### 4. Secrets Management
- **AWS Secrets Manager**: Store database credentials, API keys, and secrets
- **Environment Variables**: Use AWS Systems Manager Parameter Store for non-sensitive config

## Deployment Process

### Phase 1: Preparation (1-2 days)

1. **Update Application for Production**
   ```bash
   # Install production dependencies
   npm install --production
   
   # Update database configuration for PostgreSQL
   # Create .ebextensions directory for Elastic Beanstalk config
   mkdir -p .ebextensions
   ```

2. **Create Elastic Beanstalk Configuration Files**
   - `01_environment.config`: Environment variables and settings
   - `02_security.config`: Security group and IAM configurations
   - `03_database.config`: RDS connection settings
   - `04_scaling.config`: Auto-scaling configuration

### Phase 2: Infrastructure Setup (1-2 days)

1. **Create AWS Resources**
   ```bash
   # Using AWS CLI or AWS Management Console
   aws rds create-db-instance --db-instance-identifier gosrt-prod-db \
     --db-instance-class db.t3.medium --engine postgres \
     --master-username gosrt_admin --master-user-password ${DB_PASSWORD} \
     --allocated-storage 100 --storage-type gp3 \
     --multi-az --vpc-security-group-ids ${RDS_SG_ID} \
     --db-subnet-group-name ${DB_SUBNET_GROUP}
   
   aws elasticache create-cache-cluster --cache-cluster-id gosrt-redis \
     --cache-node-type cache.t3.micro --engine redis \
     --num-cache-nodes 1 --security-group-ids ${REDIS_SG_ID} \
     --cache-subnet-group-name ${REDIS_SUBNET_GROUP}
   ```

2. **Configure DNS and SSL**
   - Create Route 53 hosted zone
   - Request SSL certificate via AWS Certificate Manager
   - Configure CloudFront distribution

### Phase 3: Application Deployment (1 day)

1. **Create Elastic Beanstalk Application**
   ```bash
   eb init -p "Node.js 18 running on 64bit Amazon Linux 2" gosrt-regulatory-dsl
   eb create production --single --instance-type t3.medium --database
   ```

2. **Deploy Application**
   ```bash
   eb deploy production
   ```

### Phase 4: Monitoring and Optimization (Ongoing)

1. **Set Up Monitoring**
   - CloudWatch dashboards for application metrics
   - CloudWatch Logs for log aggregation
   - CloudWatch Alarms for critical metrics

2. **Configure Backup and Disaster Recovery**
   - RDS automated backups
   - S3 versioning for critical assets
   - Regular database snapshots

## Configuration Files

### 1. .ebextensions/01_environment.config
```yaml
option_settings:
  aws:elasticbeanstalk:application:environment:
    NODE_ENV: 'production'
    PORT: '8080'
    DATABASE_URL: '${RDS_HOSTNAME}:${RDS_PORT}/${RDS_DB_NAME}'
    REDIS_URL: '${REDIS_ENDPOINT}'
    NEXTAUTH_URL: '${ELB_URL}'
    ZAI_API_KEY: '${ZAI_API_KEY}'
  aws:elasticbeanstalk:container:nodejs:
    NodeCommand: 'npm start'
  aws:elasticbeanstalk:container:nodejs:staticfiles:
    '/public': '/public'
```

### 2. .ebextensions/02_security.config
```yaml
Resources:
  AWSEBSecurityGroup:
    Type: 'AWS::EC2::SecurityGroup'
    Properties:
      GroupDescription: 'Security group for Elastic Beanstalk'
      SecurityGroupIngress:
        - IpProtocol: tcp
          FromPort: 80
          ToPort: 80
          SourceSecurityGroupId: { 'Ref': 'AWSEBLoadBalancerSecurityGroup' }
        - IpProtocol: tcp
          FromPort: 443
          ToPort: 443
          SourceSecurityGroupId: { 'Ref': 'AWSEBLoadBalancerSecurityGroup' }
```

### 3. .ebextensions/03_database.config
```yaml
option_settings:
  aws:rds:postgresql:
    DBPassword: '${RDS_PASSWORD}'
    DBUser: '${RDS_USERNAME}'
```

### 4. .ebextensions/04_scaling.config
```yaml
option_settings:
  aws:autoscaling:launchconfiguration:
    InstanceType: 't3.medium'
    EC2KeyName: 'gosrt-prod-key'
  aws:autoscaling:asg:
    MinSize: '2'
    MaxSize: '6'
    DesiredCapacity: '2'
  aws:autoscaling:trigger:
    UpperThreshold: '75'
    LowerThreshold: '30'
    MeasureName: 'CPUUtilization'
    Unit: 'Percent'
```

## Environment Variables

### Production Environment
```bash
# Database
DATABASE_URL="postgresql://username:password@rds-endpoint:5432/gosrt_db"

# Redis
REDIS_URL="redis://redis-endpoint:6379"

# Application
NODE_ENV="production"
PORT="8080"
NEXTAUTH_URL="https://your-domain.com"

# AI/ML
ZAI_API_KEY="your-zai-api-key"

# Security
NEXTAUTH_SECRET="your-nextauth-secret"
ENCRYPTION_KEY="your-encryption-key"

# External Services
WEBHOOK_URL="https://your-webhook-endpoint.com"
```

## Cost Estimation

### Monthly Cost Breakdown (Approximate)
- **Elastic Beanstalk**: $150-$300 (2x t3.medium instances)
- **RDS PostgreSQL**: $100-$200 (db.t3.medium)
- **ElastiCache Redis**: $25-$50 (cache.t3.micro)
- **S3 Storage**: $5-$10 (100GB storage)
- **CloudFront**: $10-$20 (data transfer)
- **Other**: $20-$50 (CloudWatch, etc.)

**Total Estimated Monthly Cost**: $310-$630

## Monitoring and Alerting

### CloudWatch Metrics to Monitor
- **CPU Utilization**: Alert if > 80% for 5 minutes
- **Memory Utilization**: Alert if > 85% for 5 minutes
- **Database Connections**: Alert if > 80% of max connections
- **Response Time**: Alert if > 2000ms for 5 minutes
- **Error Rate**: Alert if > 5% for 5 minutes

### Log Configuration
```yaml
# .ebextensions/05_logging.config
option_settings:
  aws:elasticbeanstalk:cloudwatch:logs:
    StreamLogs: true
    DeleteLogsOnTerminate: false
    RetentionInDays: 30
  aws:elasticbeanstalk:cloudwatch:logs:health:
    EnableStreaming: true
    RetentionInDays: 30
```

## Backup and Disaster Recovery

### 1. Database Backups
- **Automated**: Daily RDS backups with 7-day retention
- **Manual**: Weekly snapshots stored in S3
- **Point-in-Time Recovery**: Enabled for RDS

### 2. Application Backups
- **Code**: Version controlled in Git repository
- **Assets**: S3 versioning enabled
- **Configuration**: Stored in AWS Systems Manager Parameter Store

### 3. Disaster Recovery Plan
1. **RDS Restore**: Use latest backup or point-in-time recovery
2. **Elastic Beanstalk**: Redeploy from Git repository
3. **DNS Update**: Update Route 53 to point to recovered environment
4. **Data Validation**: Verify data integrity and application functionality

## Security Best Practices

### 1. Network Security
- **VPC**: Private subnets for application and database
- **Security Groups**: Least privilege access
- **NACLs**: Additional network layer protection
- **WAF**: Web Application Firewall for common threats

### 2. Data Security
- **Encryption**: TLS 1.3 for all communications
- **Database**: Encryption at rest and in transit
- **Secrets**: AWS Secrets Manager for sensitive data
- **Access Control**: IAM roles with least privilege

### 3. Application Security
- **Dependencies**: Regular security updates
- **Headers**: Security headers (CSP, HSTS, etc.)
- **Authentication**: Secure session management
- **Input Validation**: Parameterized queries and input sanitization

## Performance Optimization

### 1. Database Optimization
- **Connection Pooling**: Use Prisma connection pooling
- **Indexing**: Proper database indexes
- **Query Optimization**: Efficient database queries
- **Read Replicas**: For read-heavy workloads

### 2. Application Optimization
- **Caching**: Redis for session and application caching
- **CDN**: CloudFront for static assets
- **Compression**: Gzip compression enabled
- **Bundle Optimization**: Optimized JavaScript bundles

### 3. Infrastructure Optimization
- **Auto Scaling**: Based on CPU and memory metrics
- **Load Balancing**: Application Load Balancer with health checks
- **Content Delivery**: Edge locations via CloudFront

## Testing and Validation

### 1. Pre-Deployment Testing
- **Unit Tests**: Jest for unit testing
- **Integration Tests**: API endpoint testing
- **Database Tests**: Data integrity and performance
- **Security Tests**: Vulnerability scanning

### 2. Post-Deployment Validation
- **Health Checks**: Application and database health
- **Performance Testing**: Load and stress testing
- **Security Testing**: Penetration testing
- **Functionality Testing**: End-to-end user flows

## Maintenance and Updates

### 1. Regular Maintenance
- **OS Updates**: Elastic Beanstalk managed updates
- **Database Updates**: RDS maintenance windows
- **Dependency Updates**: Regular npm updates
- **Security Patches**: Critical security updates

### 2. Deployment Process
- **Blue/Green Deployments**: Zero downtime deployments
- **Rollback Strategy**: Quick rollback capability
- **Monitoring**: Real-time monitoring during deployment
- **Validation**: Post-deployment health checks

## Troubleshooting

### Common Issues and Solutions

1. **Application Won't Start**
   - Check CloudWatch logs for errors
   - Verify environment variables
   - Check database connectivity

2. **Database Connection Issues**
   - Verify RDS security group settings
   - Check database credentials
   - Validate network connectivity

3. **Performance Issues**
   - Monitor CPU and memory usage
   - Check database query performance
   - Verify auto-scaling configuration

4. **Security Issues**
   - Review IAM roles and policies
   - Check security group rules
   - Audit access logs

## Conclusion

This AWS deployment strategy provides a secure, scalable, and cost-effective solution for deploying the GOSRT Regulatory Compliance DSL system. The architecture leverages AWS managed services to reduce operational overhead while maintaining high security and reliability standards.

The deployment process is designed to be incremental, allowing for thorough testing and validation at each stage. The monitoring and alerting configuration ensures proactive issue detection and resolution.

For ongoing maintenance, the automated backup and update processes minimize manual intervention while ensuring system stability and security.