#!/bin/bash

# Script to check current AWS setup and prepare for RDS deployment

echo "=== Checking AWS Account Setup ==="
echo ""

# Check AWS CLI configuration
echo "1. Checking AWS CLI configuration..."
aws configure list
echo ""

# Check current region
echo "2. Checking current AWS region..."
aws configure get region
echo ""

# Check existing EC2 instances
echo "3. Checking existing EC2 instances..."
aws ec2 describe-instances --query 'Reservations[*].Instances[*].[InstanceId,InstanceType,State.Name,Tags[?Key==`Name`].Value[]]' --output table
echo ""

# Check existing VPCs
echo "4. Checking existing VPCs..."
aws ec2 describe-vpcs --query 'VPCs[*].[VpcId,IsDefault,CidrBlock,Tags[?Key==`Name`].Value[]]' --output table
echo ""

# Check existing subnets
echo "5. Checking existing subnets..."
aws ec2 describe-subnets --query 'Subnets[*].[SubnetId,VpcId,CidrBlock,AvailabilityZone,Tags[?Key==`Name`].Value[]]' --output table
echo ""

# Check existing security groups
echo "6. Checking existing security groups..."
aws ec2 describe-security-groups --query 'SecurityGroups[*].[GroupId,GroupName,Description,VpcId,IpPermissions[?FromPort!=null].IpProtocol]' --output table
echo ""

# Check existing RDS instances (if any)
echo "7. Checking existing RDS instances..."
aws rds describe-db-instances --query 'DBInstances[*].[DBInstanceIdentifier,DBInstanceClass,Engine,EngineVersion,DBInstanceStatus]' --output table 2>/dev/null || echo "No RDS instances found"
echo ""

# Check existing ElastiCache clusters (if any)
echo "8. Checking existing ElastiCache clusters..."
aws elasticache describe-replication-groups --query 'ReplicationGroups[*].[ReplicationGroupId,NodeType,Status,PrimaryEndPoint.Address]' --output table 2>/dev/null || echo "No ElastiCache clusters found"
echo ""

# Check existing S3 buckets
echo "9. Checking existing S3 buckets..."
aws s3 ls
echo ""

# Check existing IAM roles
echo "10. Checking existing IAM roles..."
aws iam list-roles --query 'Roles[*].[RoleName,Arn,CreateDate]' --output table
echo ""

echo "=== Setup Analysis Complete ==="
echo ""
echo "Next steps:"
echo "1. If you have existing EC2 instances, we can use the same VPC"
echo "2. If no VPC exists, we'll create a new one"
echo "3. We'll create RDS and ElastiCache in the same VPC"
echo "4. We'll configure security groups for proper communication"
echo ""