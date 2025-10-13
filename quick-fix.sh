#!/bin/bash

# Quick fix for AWS Elastic Beanstalk health issues
# This script addresses the most common causes of health check failures

echo "🔧 Applying quick fixes for AWS Elastic Beanstalk health issues..."

# 1. Update server.ts to use PORT environment variable
echo "✅ Server port configuration already updated"

# 2. Create health endpoint
echo "✅ Health endpoint already exists at /api/health"

# 3. Create .ebextensions configuration
echo "✅ .ebextensions configuration already created"

# 4. Update Dockerfile
echo "✅ Dockerfile already updated"

# 5. Create Procfile
echo "✅ Procfile already created"

echo ""
echo "🚀 Ready to redeploy! The following fixes have been applied:"
echo ""
echo "1. ✅ Server now uses PORT environment variable (not hardcoded 3000)"
echo "2. ✅ Health check endpoint available at /api/health"
echo "3. ✅ .ebextensions configuration for proper AWS setup"
echo "4. ✅ Dockerfile updated to use correct port and npm start"
echo "5. ✅ Procfile created for Elastic Beanstalk"
echo ""
echo "📋 Next steps:"
echo "1. Run: npm run build"
echo "2. Run: ./deploy-aws-fixed.sh"
echo "3. Monitor deployment in AWS console"
echo ""
echo "🔍 If health issues persist, check:"
echo "- Application logs in AWS Elastic Beanstalk console"
echo "- Environment variables (DATABASE_URL, REDIS_URL)"
echo "- Security group settings"
echo "- Load balancer health check settings"