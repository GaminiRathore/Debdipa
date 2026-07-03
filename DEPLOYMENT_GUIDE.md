# 🚀 Deployment Guide — Debdipa's Healing Mantra

**Last Updated:** 2026-07-03  
**Status:** ✅ Production Ready

---

## Quick Start (5 minutes)

### Step 1: Configure Environment Variables
Open `.env.local` and add your real credentials:

```bash
# .env.local
RESEND_API_KEY=re_XXXXXXXXXXXXX   # Get from https://resend.com/api-keys
STORE_EMAIL=debdipa@example.com   # Where order emails go
```

### Step 2: Test Locally
```bash
npm install
npm run dev -- --port 3001
# Visit http://localhost:3001
```

### Step 3: Build for Production
```bash
npm run build
npm start
# Site runs on http://localhost:3000
```

### Step 4: Deploy
Choose one of the options below.

---

## 🎯 Recommended: Deploy to Vercel (Free, 5 mins)

**Why Vercel?** Built for Next.js. Auto-deploys on git push. Free tier includes 100GB/month bandwidth.

### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Debdipa's Healing Mantra ecommerce site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/debdipa-healing-mantra.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Select "Import Git Repository"
   - Choose your GitHub repo
   - Click "Import"

3. **Configure Environment Variables**
   - In Vercel dashboard, go to Settings → Environment Variables
   - Add:
     - Key: `RESEND_API_KEY` → Value: Your Resend API key
     - Key: `STORE_EMAIL` → Value: Order notification email
   - Click "Save"

4. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes for build
   - Your site is live! 🎉

**Your site will be at:** `https://debdipa-healing-mantra.vercel.app`

**Auto-deploy:** Any push to `main` branch auto-deploys

---

## 💻 Alternative: Self-Hosted VPS (AWS/DigitalOcean)

**Cost:** ~$5-10/month  
**Setup Time:** 30-45 minutes

### Prerequisites
- VPS with Ubuntu 22.04 (DigitalOcean, AWS EC2, Linode, etc.)
- SSH access to server

### Steps:

1. **SSH into your server**
   ```bash
   ssh root@YOUR_SERVER_IP
   ```

2. **Install Node.js & npm**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   node --version  # Should be v18.x or higher
   ```

3. **Install Nginx** (reverse proxy)
   ```bash
   sudo apt-get install -y nginx
   sudo systemctl start nginx
   ```

4. **Clone your repository**
   ```bash
   cd /var/www
   git clone https://github.com/YOUR_USERNAME/debdipa-healing-mantra.git
   cd debdipa-healing-mantra
   ```

5. **Install dependencies & build**
   ```bash
   npm install
   npm run build
   ```

6. **Create .env.local** with production credentials
   ```bash
   nano .env.local
   # Paste your Resend API key and store email
   ```

7. **Install PM2** (keeps app running)
   ```bash
   sudo npm install -g pm2
   pm2 start npm --name "debdipa" -- start
   pm2 startup
   pm2 save
   ```

8. **Configure Nginx**
   ```bash
   sudo nano /etc/nginx/sites-available/default
   ```
   
   Replace with:
   ```nginx
   server {
       listen 80;
       server_name YOUR_DOMAIN.com www.YOUR_DOMAIN.com;
   
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

9. **Enable HTTPS** (Free SSL with Let's Encrypt)
   ```bash
   sudo apt-get install -y certbot python3-certbot-nginx
   sudo certbot --nginx -d YOUR_DOMAIN.com -d www.YOUR_DOMAIN.com
   ```

10. **Restart Nginx**
    ```bash
    sudo systemctl restart nginx
    ```

Your site is now live at `https://YOUR_DOMAIN.com`

---

## 🐳 Docker Deployment (Advanced)

Create `Dockerfile` in project root:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm install --production

COPY . .
RUN npm run build

EXPOSE 3000

ENV NODE_ENV=production
CMD ["npm", "start"]
```

Build & run:
```bash
docker build -t debdipa-site .
docker run -p 3000:3000 -e RESEND_API_KEY=re_xxx -e STORE_EMAIL=xxx@example.com debdipa-site
```

Deploy to:
- AWS ECS
- DigitalOcean App Platform
- Google Cloud Run
- Railway.app (simplest)

---

## ✅ Post-Deployment Checklist

After deploying, verify:

- [ ] Home page loads at your domain
- [ ] All product pages accessible
- [ ] Add to cart works
- [ ] Checkout form loads
- [ ] Place order redirects to success page
- [ ] Test email received in your inbox
- [ ] Store owner email received order notification
- [ ] Mobile site responsive
- [ ] HTTPS (padlock icon) visible
- [ ] No console errors in DevTools

### Test a Sample Order:
1. Go to `/shop`
2. Add a product to cart
3. Click "Checkout"
4. Fill form with test data:
   - Name: Test User
   - Email: your@email.com
   - Phone: 9876543210
   - City: Kolkata
   - State: West Bengal
   - PIN: 700001
5. Click "Place Order"
6. Check your email for confirmation

---

## 🔒 Security Checklist

- [ ] HTTPS enabled (SSL certificate)
- [ ] Environment variables not in code
- [ ] `.env.local` added to `.gitignore`
- [ ] API key never logged or exposed
- [ ] Security headers enabled (✓ configured)
- [ ] No console errors about CSP violations
- [ ] Forms validated server-side

---

## 📊 Monitoring & Maintenance

### Vercel (Built-in)
- Analytics available in dashboard
- Automatic error tracking
- Performance insights

### Self-Hosted
Monitor with:
```bash
# Check app status
pm2 status

# View logs
pm2 logs debdipa

# Monitor performance
# Install: npm install -g pm2-monitoring
pm2 monit
```

---

## 🆘 Troubleshooting

### "Email not sending"
1. Verify `.env.local` has correct RESEND_API_KEY
2. Check Resend dashboard → Emails section for errors
3. Verify STORE_EMAIL is correct
4. Resend may require verified sender domain (see Resend docs)

### "Cart empty after refresh"
1. Check browser localStorage enabled
2. Open DevTools → Application → LocalStorage → look for `dhm-cart`
3. If not present, app isn't saving to localStorage

### "Build fails"
1. Clear cache: `rm -rf .next node_modules`
2. Reinstall: `npm install`
3. Rebuild: `npm run build`
4. Check console output for specific errors

### "Images not loading"
1. Verify `/public` folder has all product images
2. Check filenames match code (case-sensitive)
3. Rebuild and clear browser cache
4. On Vercel: images may take time to optimize (refresh after 5 mins)

### "Styles look wrong on mobile"
1. Hard refresh on mobile: Cmd+Shift+R (Mac) or Ctrl+Shift+F5 (Windows)
2. Clear browser cache
3. Verify Tailwind CSS is building correctly

---

## 🚀 Future Enhancements

### High Priority (Phase 2)
- [ ] Razorpay payment integration
- [ ] Order tracking system
- [ ] Admin dashboard
- [ ] Inventory management

### Medium Priority (Phase 3)
- [ ] User accounts & login
- [ ] Wishlist feature
- [ ] Product reviews & ratings
- [ ] Email newsletter signup

### Low Priority (Phase 4)
- [ ] Live chat support
- [ ] Blog/content section
- [ ] Analytics dashboard
- [ ] Multi-language support

---

## 📞 Support

### Resend Email Service
- Dashboard: https://resend.com/dashboard
- Docs: https://resend.com/docs
- Status: https://resend.com/status

### Next.js Documentation
- Docs: https://nextjs.org/docs
- Deployment: https://nextjs.org/docs/deployment

### Vercel
- Dashboard: https://vercel.com/dashboard
- Docs: https://vercel.com/docs

---

**Deployment complete? Mark as shipped! 🎉**

Update this file when deploying to new environments or making major changes.

Last deployment: _______________________  
Deployed by: _______________________  
Domain: _______________________  
