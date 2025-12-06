# Deployment Guide

## Quick Start - GitHub & Vercel

### Step 1: Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Anna Vassileva website"

# Create main branch
git branch -M main

# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git

# Push to GitHub
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Vercel will automatically detect Next.js
5. Click "Deploy"
6. Wait 1-2 minutes for deployment to complete
7. Your site will be live at `https://your-project-name.vercel.app`

### Step 3: Custom Domain (Optional)

1. In Vercel dashboard, go to Settings → Domains
2. Add your custom domain (e.g., `annavassileva.com`)
3. Follow DNS configuration instructions
4. Wait for DNS propagation (can take up to 48 hours)

## Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## Build for Production

```bash
# Create production build
npm run build

# Test production build locally
npm start
```

## Troubleshooting

### Build Fails

- Make sure Node.js version is 18 or higher
- Delete `node_modules` and `.next` folders
- Run `npm install` again
- Try `npm run build`

### Fonts Not Loading

- Fonts are loaded from Google Fonts CDN
- Check internet connection
- Verify font names in `app/layout.tsx`

### Styling Issues

- Clear browser cache
- Check that `globals.css` is imported in `layout.tsx`
- Verify Tailwind classes are correct

## Environment Variables

This project doesn't require environment variables for the static mockup.

If you add environment variables later:
1. Create `.env.local` file (never commit this)
2. Add variables in Vercel dashboard under Settings → Environment Variables

## Performance Tips

- Images: Add images to `/public` folder and use Next.js `<Image>` component
- Optimize fonts: Already configured with `display: swap`
- Enable compression: Automatically handled by Vercel

## Support

For technical issues with the website code, check:
- Next.js documentation: https://nextjs.org/docs
- TailwindCSS documentation: https://tailwindcss.com/docs
- Vercel documentation: https://vercel.com/docs
