# 🚀 GOSRT AWS Deployment Checklist

## ✅ **Pre-Deployment**
- [ ] AWS Elastic Beanstalk environment `gosrt-app-env` is ready
- [ ] RDS PostgreSQL database is configured
- [ ] ElastiCache Redis is configured
- [ ] GOSRT application built successfully
- [ ] Deployment package `gosrt-deployment.tar.gz` created (102MB)

## 📤 **Upload & Deploy**
- [ ] Upload `gosrt-deployment.tar.gz` to S3 bucket
- [ ] Go to Elastic Beanstalk Console
- [ ] Select `gosrt-app` → `gosrt-app-env`
- [ ] Click "Upload and deploy"
- [ ] Select file from S3 bucket
- [ ] Set version label: `gosrt-20251010-deployment`
- [ ] Click "Deploy"

## ⚙️ **Configure Environment Variables**
- [ ] Go to Configuration → Software
- [ ] Add **DATABASE_URL** (required)
- [ ] Add **REDIS_URL** (required)
- [ ] Add **NODE_ENV=production**
- [ ] Add **NEXTAUTH_URL** (your EB URL)
- [ ] Add **NEXTAUTH_SECRET** (generate a secure secret)

## 📊 **Monitor Deployment**
- [ ] Watch health status: `Updating` → `Launching` → `Ready`
- [ ] Check for errors in logs
- [ ] Verify no critical warnings

## ✅ **Post-Deployment Verification**
- [ ] Health endpoint returns 200: `https://your-url/api/health`
- [ ] Main application loads: `https://your-url/`
- [ ] Database connections established
- [ ] Redis connections established
- [ ] No critical errors in logs

## 🔍 **Quick Troubleshooting**
- **Health Check Failed**: Check PORT=8080 and environment variables
- **Database Error**: Verify DATABASE_URL and RDS security groups
- **Build Error**: Check logs for TypeScript/dependency issues
- **Connection Timeout**: Verify security group settings

---

**🎯 Success**: Green health status + working application + no critical errors