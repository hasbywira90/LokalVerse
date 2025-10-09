# 🚀 Deployment Guide - LokalVerse 2.0

Panduan lengkap untuk deploy website LokalVerse 2.0 ke berbagai platform hosting.

## 📋 Prerequisites

- Node.js 16+ installed
- npm 8+ installed
- Git repository setup
- Domain name (optional)

## 🛠️ Build Process

### 1. Install Dependencies
```bash
npm install
```

### 2. Build for Production
```bash
npm run build
```

### 3. Verify Build
```bash
npm run preview
```

## 🌐 Deployment Options

### Option 1: Netlify (Recommended)

#### Automatic Deployment
1. Connect GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy automatically on push

#### Manual Deployment
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
npm run build
netlify deploy --prod --dir=dist
```

#### Netlify Configuration
Create `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

### Option 2: Vercel

#### Automatic Deployment
1. Connect GitHub repository to Vercel
2. Vercel will auto-detect Vite project
3. Deploy automatically on push

#### Manual Deployment
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
npm run build
vercel --prod
```

#### Vercel Configuration
Create `vercel.json`:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### Option 3: GitHub Pages

#### Setup GitHub Actions
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - name: Checkout
      uses: actions/checkout@v3
      
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Build
      run: npm run build
      
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

### Option 4: Firebase Hosting

#### Setup Firebase
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase
firebase init hosting
```

#### Firebase Configuration
Create `firebase.json`:
```json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ],
    "headers": [
      {
        "source": "**/*.@(js|css)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=31536000"
          }
        ]
      }
    ]
  }
}
```

#### Deploy to Firebase
```bash
npm run build
firebase deploy
```

### Option 5: AWS S3 + CloudFront

#### Setup AWS CLI
```bash
# Install AWS CLI
pip install awscli

# Configure AWS
aws configure
```

#### Deploy Script
Create `deploy-aws.sh`:
```bash
#!/bin/bash

# Build project
npm run build

# Sync to S3
aws s3 sync dist/ s3://your-bucket-name --delete

# Invalidate CloudFront
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

## 🔧 Environment Variables

### Production Environment
Create `.env.production`:
```env
VITE_APP_TITLE=LokalVerse 2.0
VITE_APP_URL=https://lokalverse.com
VITE_GA_ID=G-XXXXXXXXXX
VITE_PLAUSIBLE_DOMAIN=lokalverse.com
```

### Development Environment
Create `.env.development`:
```env
VITE_APP_TITLE=LokalVerse 2.0 (Dev)
VITE_APP_URL=http://localhost:3000
VITE_GA_ID=
VITE_PLAUSIBLE_DOMAIN=
```

## 📊 Performance Optimization

### 1. Image Optimization
```bash
# Install image optimization tools
npm install -g imagemin-cli

# Optimize images
imagemin src/assets/images/* --out-dir=dist/assets/images
```

### 2. Bundle Analysis
```bash
# Install bundle analyzer
npm install -g vite-bundle-analyzer

# Analyze bundle
npm run build
vite-bundle-analyzer dist
```

### 3. Compression
```bash
# Install compression tool
npm install -g gzip-cli

# Compress files
gzip -r dist/
```

## 🔒 Security Headers

### Content Security Policy
Add to `index.html`:
```html
<meta http-equiv="Content-Security-Policy" content="
  default-src 'self';
  script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com;
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  font-src 'self' https://fonts.gstatic.com;
  img-src 'self' data: https:;
  connect-src 'self' https://www.google-analytics.com;
">
```

## 📈 Analytics Setup

### Google Analytics 4
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Plausible Analytics
```html
<script defer data-domain="lokalverse.com" src="https://plausible.io/js/script.js"></script>
```

## 🚀 Post-Deployment Checklist

- [ ] Website loads correctly
- [ ] All pages are accessible
- [ ] Images load properly
- [ ] Animations work smoothly
- [ ] Forms submit correctly
- [ ] Mobile responsiveness
- [ ] SEO meta tags
- [ ] Analytics tracking
- [ ] Performance score > 90
- [ ] Security headers
- [ ] HTTPS enabled
- [ ] Sitemap accessible
- [ ] Robots.txt accessible

## 🔧 Troubleshooting

### Common Issues

#### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

#### 404 Errors on Refresh
- Ensure SPA routing is configured
- Add redirect rules to hosting platform

#### Slow Loading
- Enable compression
- Optimize images
- Use CDN
- Implement lazy loading

#### Analytics Not Working
- Check tracking ID
- Verify domain configuration
- Test in incognito mode

## 📞 Support

- **Documentation**: [LokalVerse Docs](https://docs.lokalverse.com)
- **Community**: [Discord](https://discord.gg/lokalverse)
- **Issues**: [GitHub Issues](https://github.com/lokalverse/issues)

---

<div align="center">
  <p>🚀 Happy Deploying!</p>
  <p>Made with ❤️ by LokalVerse Team</p>
</div>