# GOSRT AWS Elastic Beanstalk Deployment Guide

## 🎯 **Current Status**
- ✅ AWS Elastic Beanstalk environment `gosrt-app-env` is ready
- ✅ GOSRT application built successfully
- ✅ Deployment package created: `gosrt-deployment.tar.gz` (102MB)
- ❌ Package not yet uploaded to AWS (requires manual steps)

## 📦 **Deployment Package Contents**
The deployment package includes:
- ✅ Next.js built application (`.next/` directory)
- ✅ Public assets (`public/` directory)
- ✅ Server configuration (`server.ts`, `start-production.ts`, `deployment-init.ts`)
- ✅ AWS configuration (`.ebextensions/`)
- ✅ Docker configuration (`Dockerfile`, `Procfile`)
- ✅ Database and Prisma files
- ✅ Package dependencies

## 🚀 **Manual Deployment Steps**

### Step 1: Upload Deployment Package to AWS

**Option A: Using AWS Management Console**
1. Go to AWS S3 Console
2. Create a new bucket (e.g., `gosrt-app-deploy-20251010`)
3. Upload `gosrt-deployment.tar.gz` to the bucket

**Option B: Using AWS CLI (if available on your local machine)**
```bash
# Upload the package to S3
aws s3 cp gosrt-deployment.tar.gz s3://your-bucket-name/gosrt-deployment.tar.gz
```

### Step 2: Deploy to Elastic Beanstalk

1. **Go to AWS Elastic Beanstalk Console**
   - Navigate to your application: `gosrt-app`
   - Select environment: `gosrt-app-env`

2. **Upload and Deploy**
   - Click "Upload and deploy"
   - Choose "Upload your code"
   - Select the `gosrt-deployment.tar.gz` file from your S3 bucket
   - Version label: `gosrt-20251010-deployment`
   - Click "Deploy"

### Step 3: Configure Environment Variables

**Critical**: You must configure these environment variables for the application to work:

1. **Go to Elastic Beanstalk Environment → Configuration → Software**
2. **Add the following environment variables**:

```bash
# Database Configuration (required)
DATABASE_URL=postgresql://username:password@your-rds-endpoint:5432/database_name

# Redis Configuration (required)
REDIS_URL=redis://your-redis-endpoint:6379

# Application Configuration (optional but recommended)
NODE_ENV=production
NEXTAUTH_URL=https://your-environment-url.elasticbeanstalk.com
NEXTAUTH_SECRET=your-secret-key-here
```

**Important**: Replace the placeholder values with your actual RDS and Redis endpoint information.

### Step 4: Monitor Deployment

1. **Monitor Health Status**
   - Watch the "Health" status in Elastic Beanstalk console
   - Expected progression: `Updating` → `Launching` → `Ready`

2. **Check Logs if Issues Occur**
   - Go to "Logs" → "Request Logs"
   - Check "Environment Health" logs
   - Review "Application Logs" for errors

## 🔍 **Troubleshooting Common Issues**

### Issue 1: Health Check Failures
**Symptoms**: Environment shows "Severe" or "Warning" health status

**Solutions**:
1. **Verify Health Endpoint**: 
   - Ensure `/api/health` endpoint is accessible
   - Should return JSON: `{"status":"healthy","timestamp":"..."}`

2. **Check Port Configuration**:
   - Application should listen on port 8080 (not 3000)
   - Verify `PORT=8080` environment variable

3. **Review Environment Variables**:
   - Ensure `DATABASE_URL` and `REDIS_URL` are correctly set
   - Check for typos in connection strings

### Issue 2: Database Connection Errors
**Symptoms**: Application fails to start with database connection errors

**Solutions**:
1. **Verify RDS Connection**:
   - Check RDS endpoint is correct
   - Ensure security groups allow Elastic Beanstalk to access RDS
   - Verify database credentials

2. **Test Database Connection**:
   ```bash
   # Connect to RDS to test
   psql $DATABASE_URL -c "SELECT version();"
   ```

### Issue 3: Build Time Errors
**Symptoms**: Deployment fails during build phase

**Solutions**:
1. **Check Build Logs**:
   - Look for TypeScript errors
   - Verify all dependencies are installed

2. **Verify Prisma Setup**:
   - Ensure Prisma client is generated
   - Check database schema is pushed

## 📋 **Post-Deployment Verification**

### 1. Health Check Verification
```bash
# Test health endpoint
curl https://your-environment-url.elasticbeanstalk.com/api/health
```

**Expected Response**:
```json
{
  "status": "healthy",
  "timestamp": "2025-10-10T...",
  "uptime": "...",
  "environment": "production",
  "version": "0.1.0"
}
```

### 2. Application Access
- **Main Application**: `https://your-environment-url.elasticbeanstalk.com`
- **Health Check**: `https://your-environment-url.elasticbeanstalk.com/api/health`

### 3. Database Verification
Check that the application can connect to the database by:
1. Accessing the main application
2. Looking for successful database queries in logs
3. Checking that compliance data loads properly

## 🎉 **Success Criteria**

The deployment is successful when:
- ✅ Elastic Beanstalk health status shows "Green" or "Ready"
- ✅ Health endpoint returns 200 OK response
- ✅ Main application loads without errors
- ✅ Database and Redis connections are established
- ✅ No critical errors in application logs

## 📞 **Support**

If you encounter any issues:
1. Check the logs in AWS Elastic Beanstalk console
2. Verify all environment variables are correctly set
3. Ensure security groups allow proper communication
4. Review this deployment guide for missed steps

---

**Next Steps**: Once deployed, you can begin testing the GOSRT application features and integrating it with your regulatory compliance workflows.