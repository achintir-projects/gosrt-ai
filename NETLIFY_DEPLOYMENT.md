# GOSRT AI Netlify Deployment

This repository is configured for static export deployment on Netlify.

## Build Configuration

The site uses Next.js static export with the following configuration:

### Build Settings
- **Build Command**: `npm run build && npm run export`
- **Publish Directory**: `out`
- **Node Version**: 20

### Next.js Configuration
- Static export enabled (`output: 'export'`)
- Image optimization disabled for static export
- Trailing slash disabled
- Base path set to empty

### Netlify Configuration
- Custom redirects for static export
- Security headers configured
- Caching rules for static assets

## Deployment Process

1. **Automatic Deployment**: Push changes to the `decision-bundles-preview-fix` branch
2. **Build**: Netlify will run `npm run build && npm run export`
3. **Publish**: Generated static files in `out/` directory will be deployed

## Features

- **Static Export**: Fully static HTML/CSS/JS for fast loading
- **Security**: Configured security headers
- **Performance**: Optimized caching rules
- **Responsive**: Mobile-friendly design

## Notes

- This is a static export version suitable for demonstration purposes
- For full functionality with API routes, a serverless deployment would be needed
- The static version showcases the UI and core functionality without backend services

## Access

The deployed site will be available at the Netlify URL once the build completes successfully.