# GOSRT AI Netlify Deployment Guide

## Overview
The GOSRT AI application has been successfully configured for Netlify deployment with:
- ✅ Netlify configuration file (`netlify.toml`)
- ✅ Next.js serverless functions support
- ✅ Successful build process (56 static pages + API routes)
- ✅ Security headers and caching rules
- ✅ TypeScript error handling for deployment

## Prerequisites
- GitHub repository: `https://github.com/achintir-projects/gosrt-ai`
- Branch: `decision-bundles-preview-fix`
- Netlify account (free tier available)

## Step 1: Connect to Netlify

### Option A: Via Netlify Dashboard (Recommended)
1. **Sign in to Netlify**
   - Go to [https://app.netlify.com/](https://app.netlify.com/)
   - Sign up/in with your GitHub account

2. **Create New Site**
   - Click "Add new site" → "Import an existing project"
   - Select "GitHub" as the provider

3. **Connect Repository**
   - Search for `achintir-projects/gosrt-ai`
   - Authorize Netlify to access your GitHub account if prompted
   - Select the `decision-bundles-preview-fix` branch

### Option B: Via Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize and deploy
netlify init --repo https://github.com/achintir-projects/gosrt-ai
netlify deploy --prod
```

## Step 2: Configure Build Settings

Netlify should automatically detect the Next.js configuration, but verify these settings:

### Basic Build Settings
- **Build command**: `npm run build`
- **Publish directory**: `.next`
- **Node version**: 20 (or latest)

### Advanced Configuration
The `netlify.toml` file already contains:
- Next.js plugin configuration
- Security headers
- Caching rules
- Redirect settings

## Step 3: Environment Variables (Optional)

Add any required environment variables in Netlify dashboard:

**Go to**: Site settings → Build & deploy → Environment

Common variables for GOSRT AI:
```
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://your-site-name.netlify.app
```

## Step 4: Deploy

1. **Trigger Deploy**
   - Click "Deploy site" button
   - Netlify will automatically:
     - Install dependencies
     - Run the build command
     - Deploy static assets and serverless functions

2. **Monitor Build**
   - Watch the build log for any errors
   - Successful build should show:
     ```
     ✓ Compiled successfully
     ✓ Generating static pages (56/56)
     ✓ Finalizing page optimization
     ```

## Step 5: Post-Deployment

### 1. Custom Domain (Optional)
- Go to Site settings → Domain management
- Add your custom domain
- Update DNS settings as instructed by Netlify

### 2. HTTPS/SSL
- Netlify automatically provides free SSL certificates
- Ensure HTTPS is enforced in site settings

### 3. Form Handling (If needed)
- Netlify provides built-in form handling
- Add `netlify` attribute to your forms if using Netlify forms

## Troubleshooting

### Common Issues

**Build Fails**
- Check the build log in Netlify dashboard
- Ensure all dependencies are in `package.json`
- Verify Node.js version compatibility

**404 Errors**
- Check that `netlify.toml` redirect rules are correct
- Verify static files are in the `.next` directory

**API Routes Not Working**
- Ensure `@netlify/plugin-nextjs` is installed
- Check that API routes are in `app/api/` directory

**Large File Warnings**
- The repository contains some large files (JSON, tar.gz)
- Consider using Git LFS for files >50MB in future commits

### Performance Optimization

The `netlify.toml` already includes:
- Static asset caching (1 year)
- Security headers
- Compression settings

For additional optimization:
- Enable Netlify's CDN acceleration
- Use Netlify's image optimization
- Implement edge functions for dynamic content

## Monitoring

### Netlify Analytics
- Enable in Site settings → Analytics
- Monitor traffic, performance, and user behavior

### Build Notifications
- Set up email/slack notifications for build status
- Configure deploy previews for pull requests

## Rollback

If deployment fails:
1. Go to Deploys tab in Netlify dashboard
2. Find the last successful deploy
3. Click "Publish deploy" to rollback

## Cost

- **Netlify Free Tier**: 100GB bandwidth, 300 build minutes/month
- **Pro Tier**: $19/month for more bandwidth and build minutes
- **Business Tier**: $99/month for advanced features

GOSRT AI should work well within the free tier for moderate usage.

## Support

- Netlify Documentation: [https://docs.netlify.com/](https://docs.netlify.com/)
- Next.js on Netlify: [https://docs.netlify.com/integrations/frameworks/next-js/](https://docs.netlify.com/integrations/frameworks/next-js/)
- GOSRT AI Repository: [https://github.com/achintir-projects/gosrt-ai](https://github.com/achintir-projects/gosrt-ai)

---

**Next Steps**: Connect your repository to Netlify and deploy! The configuration is ready and the build process has been tested successfully.