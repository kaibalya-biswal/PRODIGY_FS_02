# Deployment Guide

This guide covers different deployment options for the Employee Management System.

## 🚀 Vercel (Recommended)

Vercel provides the easiest deployment experience for React applications.

### Steps:

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Add environment variables:
     - `REACT_APP_SUPABASE_URL`: Your Supabase project URL
     - `REACT_APP_SUPABASE_ANON_KEY`: Your Supabase anon key
   - Click "Deploy"

3. **Configure Custom Domain (Optional)**
   - Go to Project Settings → Domains
   - Add your custom domain
   - Update DNS records as instructed

## 🌐 Netlify

### Steps:

1. **Build the Project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `build` folder
   - Or connect your GitHub repository

3. **Add Environment Variables**
   - Go to Site Settings → Environment Variables
   - Add:
     - `REACT_APP_SUPABASE_URL`
     - `REACT_APP_SUPABASE_ANON_KEY`

## ☁️ AWS S3 + CloudFront

### Steps:

1. **Build the Project**
   ```bash
   npm run build
   ```

2. **Upload to S3**
   - Create an S3 bucket
   - Enable static website hosting
   - Upload the `build` folder contents

3. **Set Up CloudFront**
   - Create a CloudFront distribution
   - Point to your S3 bucket
   - Configure custom domain (optional)

## 🔧 Environment Variables

Make sure to set these environment variables in your deployment platform:

```env
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your_anon_key_here
```

## 🛡️ Security Considerations

1. **Never commit `.env` files** to version control
2. **Use environment variables** for all sensitive data
3. **Enable HTTPS** for production deployments
4. **Set up proper CORS** in Supabase if needed
5. **Review RLS policies** before going live

## 📊 Performance Optimization

1. **Enable gzip compression** on your hosting platform
2. **Set up CDN** for static assets
3. **Optimize images** before deployment
4. **Enable caching** for static resources

## 🔍 Post-Deployment Checklist

- [ ] Test all CRUD operations
- [ ] Verify authentication works
- [ ] Check responsive design
- [ ] Test on different browsers
- [ ] Verify HTTPS is working
- [ ] Check console for errors
- [ ] Test search functionality
- [ ] Verify form validation

## 🆘 Troubleshooting

### Common Issues:

1. **Environment variables not working**
   - Ensure variables start with `REACT_APP_`
   - Redeploy after adding variables

2. **CORS errors**
   - Check Supabase CORS settings
   - Verify your domain is allowed

3. **Authentication issues**
   - Verify Supabase URL and keys
   - Check admin_users table setup

## 📞 Support

If you encounter deployment issues:
- Check the [troubleshooting section](README.md#troubleshooting)
- Open an issue on GitHub
- Review platform-specific documentation
