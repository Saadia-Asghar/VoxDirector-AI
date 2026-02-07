# 🚀 Deployment Guide - VoxDirector AI

This guide will help you deploy VoxDirector AI to various hosting platforms.

## 📋 Pre-Deployment Checklist

- [ ] Ensure all dependencies are installed (`npm install`)
- [ ] Test the app locally (`npm run dev`)
- [ ] Build the production version (`npm run build`)
- [ ] Verify the build works (`npm run preview`)
- [ ] Have your Gemini API key ready

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)

Vercel offers the easiest deployment with automatic builds and HTTPS.

#### Steps:

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Set Environment Variables**
   - Go to your project dashboard on Vercel
   - Navigate to Settings → Environment Variables
   - Add: `GEMINI_API_KEY` with your API key value
   - Redeploy the project

5. **Production Deployment**
   ```bash
   vercel --prod
   ```

**Vercel Configuration** (`vercel.json`):
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "env": {
    "GEMINI_API_KEY": "@gemini_api_key"
  }
}
```

---

### Option 2: Netlify

Netlify provides similar features to Vercel with drag-and-drop deployment.

#### Steps:

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy via Netlify CLI**
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify deploy
   ```

3. **Set Environment Variables**
   - Go to Site Settings → Build & Deploy → Environment
   - Add: `GEMINI_API_KEY` with your API key value

4. **Production Deployment**
   ```bash
   netlify deploy --prod
   ```

**Netlify Configuration** (`netlify.toml`):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

### Option 3: GitHub Pages

GitHub Pages is free but requires some additional configuration.

#### Steps:

1. **Update `vite.config.ts`**
   ```typescript
   export default defineConfig({
     base: '/VoxDirector-AI/', // Replace with your repo name
     // ... rest of config
   })
   ```

2. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Add deploy script to `package.json`**
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Configure GitHub Pages**
   - Go to repository Settings → Pages
   - Select `gh-pages` branch
   - Save

**Note**: GitHub Pages doesn't support environment variables. You'll need to use a different approach for API keys (not recommended for production).

---

### Option 4: Railway

Railway offers easy deployment with environment variable support.

#### Steps:

1. **Create a Railway account** at [railway.app](https://railway.app)

2. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   ```

3. **Login and initialize**
   ```bash
   railway login
   railway init
   ```

4. **Add environment variables**
   ```bash
   railway variables set GEMINI_API_KEY=your_api_key_here
   ```

5. **Deploy**
   ```bash
   railway up
   ```

---

### Option 5: Self-Hosted (VPS/Cloud)

Deploy to your own server using Nginx or Apache.

#### Steps:

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Copy `dist` folder to your server**
   ```bash
   scp -r dist/* user@your-server:/var/www/voxdirector
   ```

3. **Configure Nginx**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       root /var/www/voxdirector;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }

       # Enable gzip compression
       gzip on;
       gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
   }
   ```

4. **Restart Nginx**
   ```bash
   sudo systemctl restart nginx
   ```

---

## 🔐 Environment Variables

All deployment platforms need the following environment variable:

| Variable | Description | Example |
|----------|-------------|---------|
| `GEMINI_API_KEY` | Your Google Gemini API key | `AIza...` |

### Security Best Practices:

1. **Never commit** `.env.local` to version control
2. **Use platform-specific** environment variable management
3. **Rotate API keys** regularly
4. **Set up rate limiting** if deploying publicly
5. **Monitor API usage** to prevent abuse

---

## 🧪 Testing Production Build Locally

Before deploying, test the production build:

```bash
# Build the project
npm run build

# Preview the build
npm run preview
```

Visit `http://localhost:4173` to test the production build.

---

## 🐛 Common Deployment Issues

### Issue: API Key Not Working

**Solution**: Ensure the environment variable is named exactly `GEMINI_API_KEY` and is accessible during build time.

### Issue: 404 on Page Refresh

**Solution**: Configure your hosting platform to redirect all routes to `index.html` (SPA routing).

### Issue: Build Fails

**Solution**: 
- Clear cache: `rm -rf node_modules dist .vite`
- Reinstall: `npm install`
- Rebuild: `npm run build`

### Issue: Large Bundle Size

**Solution**: 
- Enable code splitting in Vite
- Use dynamic imports for heavy components
- Optimize images and assets

---

## 📊 Performance Optimization

### Before Deployment:

1. **Optimize Images**
   - Compress images
   - Use WebP format
   - Implement lazy loading

2. **Code Splitting**
   - Use dynamic imports
   - Split vendor bundles

3. **Enable Compression**
   - Enable gzip/brotli on server
   - Minify CSS and JS

4. **CDN Configuration**
   - Use CDN for static assets
   - Enable caching headers

---

## 🔄 Continuous Deployment

### GitHub Actions Example:

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

---

## 📈 Monitoring

After deployment, monitor:

- **API Usage**: Check Gemini API quota
- **Error Rates**: Use platform analytics
- **Performance**: Monitor load times
- **User Feedback**: Set up error tracking (e.g., Sentry)

---

## 🎉 Post-Deployment

1. Test all features in production
2. Share your deployment URL
3. Monitor for any issues
4. Set up analytics (optional)
5. Configure custom domain (optional)

---

**Need help?** Open an issue on GitHub or check the main README.md for troubleshooting tips.
