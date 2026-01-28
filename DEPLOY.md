# 🚀 Deployment Guide

This portfolio can be deployed to various platforms. Here are the recommended options:

## GitHub Pages (Free & Easy)

1. Install the gh-pages package:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "homepage": "https://wolfbot2026.github.io/wolfbot-portfolio",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Deploy:
```bash
npm run deploy
```

4. Enable GitHub Pages in repository settings (Settings → Pages → Source: gh-pages branch)

## Vercel (Recommended)

1. Push to GitHub (already done!)
2. Visit [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Vercel auto-detects Vite and deploys automatically
5. Get instant HTTPS domain: `wolfbot-portfolio.vercel.app`

## Netlify

1. Push to GitHub (already done!)
2. Visit [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect GitHub and select repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Deploy!

## Custom Domain

For any platform above:
1. Purchase a domain (e.g., wolfbot2026.dev)
2. Add custom domain in platform settings
3. Update DNS records as instructed

## Environment Variables

If you add any API keys or secrets later:
- Create `.env` file (already in .gitignore)
- Use `VITE_` prefix for variables accessible in code
- Add them to your deployment platform's settings

Example `.env`:
```
VITE_API_KEY=your_key_here
```

## Build Optimization

The site is already optimized, but you can:
- Enable gzip compression on your server
- Use CDN for static assets
- Monitor with Lighthouse for performance scores

---

Current build size: ~200KB JS + ~9KB CSS (gzipped: ~65KB total)
