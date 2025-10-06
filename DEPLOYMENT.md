# Deployment Guide

This guide covers deploying PhoneDonate to various platforms.

## 🌐 Frontend Deployment

### Netlify (Recommended)

1. **Build the project**
```bash
npm run build
```

2. **Deploy to Netlify**
- Drag the `dist` folder to [netlify.com/drop](https://netlify.com/drop)
- Or connect your GitHub repo for automatic deployments

3. **Environment Variables**
In Netlify dashboard → Site settings → Environment variables:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

### Vercel

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Deploy**
```bash
vercel --prod
```

3. **Set environment variables**
```bash
vercel env add VITE_SUPABASE_URL
vercel env add VITE_SUPABASE_ANON_KEY
```

### GitHub Pages

1. **Install gh-pages**
```bash
npm install --save-dev gh-pages
```

2. **Add to package.json scripts**
```json
"deploy": "npm run build && gh-pages -d dist"
```

3. **Deploy**
```bash
npm run deploy
```

## 🗄️ Database (Supabase)

Supabase is already cloud-hosted, but for production:

1. **Upgrade plan** if needed for more users
2. **Configure custom domain** in Supabase settings
3. **Set up backup policies**
4. **Monitor usage** in dashboard

## 🔒 Security Checklist

### Before Going Live

- [ ] Update all default values in `.env`
- [ ] Enable email confirmation in Supabase Auth settings
- [ ] Set up proper CORS policies
- [ ] Review Row Level Security policies
- [ ] Test all authentication flows
- [ ] Verify admin user creation process

### Supabase Production Settings

1. **Auth Settings**
   - Enable email confirmation
   - Set up custom email templates
   - Configure redirect URLs

2. **Database**
   - Review and test all RLS policies
   - Set up database backups
   - Monitor performance

3. **API**
   - Review rate limiting
   - Monitor API usage

## 📊 Monitoring

### Recommended Tools
- **Supabase Dashboard** - Database and auth metrics
- **Netlify Analytics** - Traffic and performance
- **Google Analytics** - User behavior
- **Sentry** - Error tracking (optional)

### Key Metrics to Monitor
- User registrations
- Donation submissions
- Admin activity
- Page load times
- Error rates

## 🚀 Production Optimizations

### Performance
- Enable gzip compression
- Set up CDN for assets
- Optimize images
- Enable caching headers

### SEO
- Add meta descriptions
- Set up Open Graph tags
- Create sitemap.xml
- Add structured data

## 🔄 CI/CD Pipeline

Example GitHub Actions workflow (`.github/workflows/deploy.yml`):

```yaml
name: Deploy to Netlify

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm install
      
    - name: Build
      run: npm run build
      env:
        VITE_SUPABASE_URL: ${{ secrets.VITE_SUPABASE_URL }}
        VITE_SUPABASE_ANON_KEY: ${{ secrets.VITE_SUPABASE_ANON_KEY }}
        
    - name: Deploy to Netlify
      uses: netlify/actions/cli@master
      with:
        args: deploy --dir=dist --prod
      env:
        NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
        NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
```

## 🌍 Custom Domain

### Netlify
1. Go to Domain settings
2. Add your custom domain
3. Configure DNS records

### Supabase
1. Go to Settings → Custom Domains
2. Add your domain
3. Update environment variables

## 📞 Support

For deployment issues:
1. Check the platform's documentation
2. Review environment variables
3. Test locally first
4. Check browser console for errors

Happy deploying! 🎉