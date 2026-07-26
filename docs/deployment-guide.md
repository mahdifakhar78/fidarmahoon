# FidarMahoon · Deployment Guide

A step-by-step guide to deploying the site live.

---

## Option 1 — Vercel (Recommended)

Vercel is the cleanest deployment platform for this setup.
Free tier covers everything you need.

### Steps

1. **Create a GitHub repository** and push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/fidarmahoon.git
   git push -u origin main
   ```

2. **Sign up at https://vercel.com** with your GitHub account

3. **Import the repository:**
   - Click "Add New" → "Project"
   - Select your fidarmahoon repository
   - Vercel auto-detects the Vite framework
   - Click "Deploy"

4. **First deployment** takes 60–90 seconds. You'll get a URL like `fidarmahoon-abc123.vercel.app`

5. **Add custom domain:**
   - In Vercel dashboard → your project → Settings → Domains
   - Add `fidarmahoon.com` (and `www.fidarmahoon.com`)
   - Vercel will give you DNS records to configure
   - Add the records at your domain registrar (e.g., GoDaddy, Namecheap)
   - DNS propagation takes 5 minutes to 24 hours
   - HTTPS is automatic — Vercel issues a Let's Encrypt certificate

6. **Subsequent deployments** are automatic — every `git push` deploys

---

## Option 2 — Netlify (Alternative)

Same workflow as Vercel:

1. Push code to GitHub
2. Sign up at https://netlify.com
3. "New site from Git" → select your repo
4. Build settings auto-detected from `netlify.toml`
5. Add custom domain in Site settings → Domain management
6. Configure DNS records at your registrar
7. HTTPS auto-issued

---

## Option 3 — Iranian Hosting (if international hosting is problematic)

For Iranian audiences, you may want to consider Iranian hosting for
better local performance and payment options:

### Recommended Iranian providers:
- **ParsPack** (https://parspack.com) — VPS or shared hosting
- **AsiaTech** (https://asiatech.cloud) — cloud hosting
- **Sinad** (https://sinad.ir) — managed hosting

### Manual upload approach:
1. Run `npm run build` locally
2. Upload the contents of `/dist/` to your hosting via FTP/SFTP
3. Ensure the host serves `index.html` as default document
4. Configure HTTPS via the provider's panel (most include Let's Encrypt)

### Hybrid strategy (recommended):
- Deploy to Vercel/Netlify (international users)
- Configure DNS so Iranian traffic routes to Iranian hosting copy
- Maintain both via the same git repository

---

## Option 4 — Self-hosted (advanced)

If you have a VPS, Docker, or company server:

1. Build: `npm run build`
2. Copy `/dist/` to your server
3. Configure nginx or caddy to serve from `/dist/`

### Sample nginx config:

```nginx
server {
    listen 80;
    server_name fidarmahoon.com www.fidarmahoon.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name fidarmahoon.com www.fidarmahoon.com;

    ssl_certificate /etc/letsencrypt/live/fidarmahoon.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/fidarmahoon.com/privkey.pem;

    root /var/www/fidarmahoon/dist;
    index index.html;

    location / {
        try_files $uri $uri/ $uri.html /404.html;
    }

    # Cache static assets aggressively
    location ~* \.(js|css|png|jpg|jpeg|webp|avif|svg|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Don't cache HTML
    location ~* \.html$ {
        add_header Cache-Control "no-cache, must-revalidate";
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";
    add_header Referrer-Policy "strict-origin-when-cross-origin";
    add_header Permissions-Policy "camera=(), microphone=(), geolocation=()";

    # Custom 404
    error_page 404 /404.html;
}
```

---

## Post-Deployment Verification

After deployment, verify these immediately:

- [ ] Home page loads at the domain
- [ ] All 6 primary navigation links work
- [ ] Filter and search work on /work.html
- [ ] All 3 project case study pages load
- [ ] Press, Legal, and Sitemap pages load from footer
- [ ] 404 page shows for nonexistent URLs
- [ ] HTTPS works (no certificate warnings)
- [ ] Mobile menu opens and closes
- [ ] Theme toggle works
- [ ] No console errors in browser DevTools

If anything fails, check:
- Build output in deployment platform's logs
- DNS records (use https://dnschecker.org)
- Cache (try incognito mode to bypass cache)
