# 🌿 Debdipa's Healing Mantra — E-commerce Website

A modern, fully-featured e-commerce website for Debdipa's Healing Mantra, a natural Ayurvedic skin and hair care brand. Built with Next.js 16, TypeScript, and Tailwind CSS.

**Live Site:** [debdipa-healing-mantra.vercel.app](https://debdipa-healing-mantra.vercel.app)  
**Status:** ✅ Production Ready

---

## ✨ Features

### 🛍️ E-commerce
- **Product Catalog:** 14 curated Ayurvedic skin & hair care products
- **Shopping Cart:** Full cart functionality with localStorage persistence
- **Checkout:** Form validation, address handling, free shipping on ₹999+
- **Order Management:** Email confirmations to customer and store owner
- **Product Search:** Browse by category (Hair, Skin, Body, Combo)

### 🎨 Design & UX
- **Responsive Design:** Mobile-first approach (mobile, tablet, desktop)
- **Modern UI:** Beautiful gradient hero, product cards, testimonials
- **Smooth Interactions:** Cart drawer, mobile menu, FAQ accordion
- **Brand Identity:** Custom color palette (Purple #3d1a6e, Gold #c9902a)
- **Fixed Elements:** Floating WhatsApp button, sticky header with marquee ticker

### 🔒 Security & Performance
- **Security Headers:** XSS protection, clickjacking prevention, MIME sniffing protection
- **Form Validation:** Client + server-side validation on checkout
- **Email Security:** Resend API integration (verified sender)
- **Static Pre-rendering:** 26 pages pre-rendered for maximum speed
- **Image Optimization:** AVIF + WebP formats, responsive images

### 📱 SEO & Accessibility
- **Meta Tags:** Title, description on all pages
- **Structured Data:** JSON-LD Product schema on product pages
- **Sitemap & Robots:** Auto-generated XML sitemap and robots.txt
- **Page Routing:** Clean URLs with dynamic product slugs

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Development
```bash
# Install dependencies
npm install

# Start dev server on port 3001
npm run dev -- --port 3001

# Open browser to http://localhost:3001
```

### Production Build
```bash
# Build optimized site
npm run build

# Start production server
npm start

# Server runs on http://localhost:3000
```

---

## 📁 Project Structure

```
debdipa-healing-mantra/
├── app/                          # Next.js App Router
│   ├── page.tsx                 # Home page
│   ├── layout.tsx               # Root layout with header/footer
│   ├── globals.css              # Global styles
│   ├── about/                   # About founder page
│   ├── contact/                 # Contact page
│   ├── checkout/                # Checkout & cart
│   ├── shop/                    # Product listing & detail
│   ├── order-success/           # Order confirmation
│   ├── api/send-order-email/    # Email API
│   ├── robots.txt               # SEO robots file
│   └── sitemap.xml              # SEO sitemap
├── components/                   # React components
│   ├── Header.tsx               # Navigation + marquee ticker
│   ├── Footer.tsx               # Footer with links
│   ├── ProductCard.tsx          # Product card component
│   ├── CartDrawer.tsx           # Cart sidebar
│   └── MobileMenu.tsx           # Mobile navigation
├── lib/                          # Utilities & context
│   ├── CartContext.tsx          # Cart state management
│   └── products.ts              # Product data & helpers
├── public/                       # Static assets
│   ├── logo.JPG                 # Brand logo
│   ├── hero image.png           # Hero background
│   ├── product[1-14].*          # Product images (JPG + WebP)
│   └── about me.webp            # Founder photo
├── .env.local                   # Environment variables (not committed)
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript config
├── tailwind.config.ts           # Tailwind CSS config
├── next.config.ts               # Next.js config with security headers
├── DEPLOYMENT_GUIDE.md          # Detailed deployment instructions
├── SHIPPING_CHECKLIST.md        # Complete feature checklist
└── QUICK_REFERENCE.txt          # Quick shipping reference

```

---

## 🛠 Tech Stack

| Layer | Tech |
|-------|------|
| **Framework** | Next.js 16.2.9 |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS 4 |
| **State** | React Context API |
| **Email** | Resend SDK |
| **Storage** | Browser localStorage |
| **Deployment** | Vercel (recommended) |

---

## 🔧 Configuration

### Environment Variables
Create `.env.local` with:
```bash
RESEND_API_KEY=re_your_api_key_here    # From https://resend.com
STORE_EMAIL=your@email.com              # Order notification email
```

### WhatsApp Button (Optional)
Edit `app/layout.tsx` line ~105:
```jsx
href={`https://wa.me/+91XXXXXXXXXX`}  // Replace with your number
```

### Contact Information
Update in:
- `components/Footer.tsx` — Footer contact details
- `app/contact/page.tsx` — Contact page info

---

## 📊 Build & Deployment

### Build Output
```
✓ 26 pages pre-rendered
✓ Zero errors
✓ Build time: ~20 seconds
✓ Static HTML pages included
✓ API routes ready
```

### Deploy to Vercel (Recommended)
```bash
# Push to GitHub
git push origin main

# Deploy on Vercel
# 1. Go to https://vercel.com
# 2. Import GitHub repo
# 3. Add environment variables
# 4. Click Deploy
# Live in 2-3 minutes!
```

### Deploy to Self-Hosted VPS
See `DEPLOYMENT_GUIDE.md` for detailed instructions for:
- DigitalOcean
- AWS EC2
- Linode
- Docker deployment

---

## 🔐 Security Features

✅ **Security Headers**
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `X-XSS-Protection: 1; mode=block`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: geolocation=(), microphone=(), camera=()`

✅ **Form Security**
- Email validation (RFC 5322)
- Phone validation (Indian 10-digit format)
- PIN code validation (6 digits)
- CSRF protection (Next.js built-in)

✅ **Data Privacy**
- No sensitive data in URLs
- Cart stored locally (not server)
- Email sent via trusted service (Resend)
- No tracking pixels or analytics without consent

---

## 📋 Pages & Routes

| Route | Purpose |
|-------|---------|
| `/` | Home page with hero, products, FAQ |
| `/shop` | Product listing with filtering |
| `/shop/[slug]` | Product detail page (14 products) |
| `/about` | Founder story & mission |
| `/contact` | Contact form & information |
| `/checkout` | Checkout form & payment (COD) |
| `/order-success` | Order confirmation |
| `/api/send-order-email` | Email API endpoint |
| `/sitemap.xml` | XML sitemap (auto-generated) |
| `/robots.txt` | Robots file (auto-generated) |

---

## 🧪 Testing

### Local Testing
```bash
# Dev server
npm run dev -- --port 3001
curl http://localhost:3001  # Should show home page

# Test checkout
1. Add product to cart
2. Go to /checkout
3. Fill form with test data
4. Click "Place Order"
5. Should redirect to /order-success
```

### Build Verification
```bash
npm run build
# Should complete with 26 pages pre-rendered

npm start
# Production server ready at http://localhost:3000
```

---

## 🚀 Future Enhancements

### Phase 2 (Razorpay Integration)
- [ ] Razorpay payment gateway
- [ ] Online payment option (alongside COD)
- [ ] Payment verification webhook
- [ ] Order tracking system

### Phase 3 (User Accounts)
- [ ] User registration & login
- [ ] Order history
- [ ] Wishlist feature
- [ ] Saved addresses

### Phase 4 (Advanced Features)
- [ ] Product reviews & ratings
- [ ] Live chat support
- [ ] Admin dashboard
- [ ] Inventory management
- [ ] Blog/content section

---

## 📞 Support & Documentation

### Key Documents
- **DEPLOYMENT_GUIDE.md** — Step-by-step deployment (Vercel/VPS/Docker)
- **SHIPPING_CHECKLIST.md** — Complete feature list & pre-deployment checklist
- **QUICK_REFERENCE.txt** — Quick shipping reference card

### External Resources
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Resend Email Docs](https://resend.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## 📄 License

Private project. All rights reserved. © Debdipa's Healing Mantra 2026.

---

## ✅ Production Checklist

Before going live:
- [ ] `.env.local` configured with real Resend API key
- [ ] Build passes: `npm run build`
- [ ] All pages load without errors
- [ ] Cart functionality tested
- [ ] Checkout form validated
- [ ] Email sending works
- [ ] Mobile responsive verified
- [ ] Security headers confirmed
- [ ] Deployed to Vercel or VPS
- [ ] Domain configured
- [ ] WhatsApp number updated (if needed)

---

**Status:** ✅ Ready to Ship!  
**Last Updated:** 2026-07-03  
**Built by:** Claude Code
