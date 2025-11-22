# PreWeddingAI - Complete Application

## 🎉 Your AI Pre-Wedding Photo Service is Ready!

A complete, production-ready Next.js application for generating AI pre-wedding photos with:
- FREE sample workflow
- Paid packages with Razorpay payments
- Email notifications
- Supabase database
- Fully responsive design
- Complete order management

---

## 📋 What's Included

✅ Homepage with all sections (Hero, Features, Pricing, Gallery, Testimonials, FAQ)
✅ FREE sample page with photo upload
✅ Custom order page with payment integration
✅ Success/confirmation pages
✅ Email notifications (customer + admin)
✅ Database integration (Supabase)
✅ Payment gateway (Razorpay)
✅ Responsive design (mobile-first)
✅ Modern UI with animations

---

## 🚀 Quick Start Guide

### Step 1: Install Dependencies

```bash
cd preweddingai
npm install
```

### Step 2: Set Up Environment Variables

Create a `.env.local` file:

```bash
cp .env.example .env.local
```

Then fill in your credentials (see Setup sections below)

### Step 3: Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000

---

## 🔧 Complete Setup Instructions

### 1. Supabase Database Setup (FREE)

1. Go to https://supabase.com
2. Create a new project (FREE tier)
3. Once created, go to **Project Settings** > **API**
4. Copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` `public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

5. Create the `orders` table:
   - Go to **SQL Editor**
   - Run this SQL:

```sql
CREATE TABLE orders (
  id TEXT PRIMARY KEY,
  order_type TEXT NOT NULL,
  groom_name TEXT NOT NULL,
  bride_name TEXT NOT NULL,
  email TEXT,
  whatsapp TEXT,
  wedding_date TEXT,
  package_type TEXT,
  amount INTEGER,
  payment_id TEXT,
  payment_status TEXT,
  customizations JSONB,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 2. Razorpay Payment Setup (FREE Test Mode)

1. Go to https://razorpay.com
2. Sign up and create account
3. Go to **Settings** > **API Keys**
4. Generate **Test Mode** keys
5. Copy:
   - Key ID → `NEXT_PUBLIC_RAZORPAY_KEY_ID`
   - Key Secret → `RAZORPAY_KEY_SECRET`

**Note:** Start with TEST mode. Switch to LIVE mode only when ready to accept real payments.

### 3. Email Setup with Resend (FREE)

1. Go to https://resend.com
2. Sign up for FREE account (100 emails/day free)
3. Add your domain: `preweddingai.com`
4. Verify domain (add DNS records they provide)
5. Create API key → `RESEND_API_KEY`
6. Configure sender email: `orders@preweddingai.com`

**Alternative (Simpler for Testing):**
Use your email temporarily:
```
RESEND_API_KEY=re_123...
ADMIN_EMAIL=your-personal-email@gmail.com
```

### 4. Domain Setup

**Buy Domain:**
- GoDaddy, Hostinger, or Namecheap
- Search for: `preweddingai.com`
- Cost: ₹500-800/year

**Email Setup:**
- Use Zoho Mail FREE (5 emails)
- Or Hostinger includes email with domain

---

## 📦 Deployment to Vercel (FREE & INSTANT)

### Step 1: Push to GitHub

```bash
cd preweddingai
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/preweddingai.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "New Project"
4. Import your `preweddingai` repository
5. Add Environment Variables:
   - All variables from `.env.local`
6. Click "Deploy"

**Done!** Your site will be live at: `preweddingai.vercel.app`

### Step 3: Connect Custom Domain

1. In Vercel project settings → **Domains**
2. Add `preweddingai.com`
3. Update DNS at your domain provider:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

**In 24-48 hours:** Your site will be live at `preweddingai.com`!

---

## 💰 Cost Breakdown

**TOTAL INITIAL COST: ₹800 only!**

| Service | Cost | What You Get |
|---------|------|--------------|
| Domain | ₹500-800/year | preweddingai.com |
| Vercel Hosting | FREE | Unlimited bandwidth, automatic SSL |
| Supabase Database | FREE | 500MB storage, 50,000 rows |
| Resend Email | FREE | 100 emails/day (3,000/month) |
| Razorpay | FREE | Test mode unlimited, 2% on paid transactions |

**After 100 orders:**
- Upgrade Resend: $20/month for 50,000 emails
- Supabase stays FREE (more than enough)
- Vercel stays FREE

---

## 🎯 How It Works (User Flow)

### FREE Sample Flow:
1. User uploads couple photos
2. Enters contact details (email/WhatsApp)
3. Receives order confirmation
4. YOU receive email with order details
5. YOU manually generate photo using AI tools
6. YOU add watermark "PreWeddingAI.com"
7. YOU email photo to customer within 24 hours

### Paid Order Flow:
1. User chooses package (₹299, ₹799, or ₹1,999)
2. Customizes each photo (location, pose, outfits)
3. Pays via Razorpay
4. Receives order confirmation
5. YOU receive payment + order details
6. YOU manually generate photos
7. YOU email watermark-free photos within 24 hours

---

## 📧 Email Templates

Your customers receive beautiful HTML emails with:
- Order confirmation
- Timeline with progress steps
- Order details
- Contact information

YOU receive admin notifications with:
- Customer details
- Order type
- Payment amount
- Customization preferences

---

## 🛠️ Manual Order Processing

Since AI generation happens manually, here's your workflow:

1. **Receive Order Email**
   - Check orders@preweddingai.com
   - Note: Order ID, customer details, preferences

2. **Generate Photos**
   - Use Ideogram.ai, Leonardo.ai, or Midjourney
   - Follow customer's customization choices
   - Ensure high quality (4K)

3. **Add Watermark (FREE samples only)**
   - Use Canva or Photoshop
   - Diagonal "PreWeddingAI.com" text
   - 40-60% opacity

4. **Deliver Photos**
   - Send from orders@preweddingai.com
   - Use WeTransfer for large files (FREE)
   - Or attach directly if < 25MB

5. **Update Database** (optional)
   - Go to Supabase dashboard
   - Update order status to "delivered"

---

## 📱 Testing Before Launch

### Test FREE Sample:
1. Go to `/free-sample`
2. Upload test photos
3. Fill form
4. Check you receive email
5. Verify database entry in Supabase

### Test Paid Order:
1. Go to `/order`
2. Select package
3. Fill details
4. Use Razorpay TEST card: `4111 1111 1111 1111`
5. Any future date, any CVV
6. Verify payment confirmation

---

## 🎨 Customization

### Change Colors:
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#YOUR_COLOR',    // Rose gold currently
  secondary: '#YOUR_COLOR',  // Deep red
  accent: '#YOUR_COLOR',     // Gold
}
```

### Change Pricing:
Edit `lib/razorpay.ts`:
```typescript
export const PACKAGE_PRICES = {
  single: 299,   // Change this
  triple: 799,   // Change this
  premium: 1999, // Change this
}
```

### Add More Locations/Styles:
Edit `/app/order/page.tsx` - add to dropdown options

---

## 📊 Tracking Orders

**Supabase Dashboard:**
1. Go to your Supabase project
2. Click "Table Editor"
3. Select "orders" table
4. View all orders in real-time

**Export Orders:**
- Click "..." → "Export as CSV"
- Analyze in Excel/Google Sheets

---

## 🐛 Troubleshooting

### "Email not sending"
- Check Resend API key is correct
- Verify domain is verified in Resend
- Check Vercel logs for errors

### "Payment failing"
- Ensure Razorpay keys are correct
- Check you're using TEST mode keys
- Verify keys are in Vercel environment variables

### "Database error"
- Check Supabase URL and key
- Verify table was created correctly
- Check Supabase project is active

### "Site not loading"
- Check Vercel deployment status
- Verify all environment variables are set
- Check browser console for errors

---

## 📈 Scaling Your Business

### 0-50 Orders:
- Manual processing works fine
- Use FREE tiers of all services
- Cost: ₹800/year (domain only)

### 50-200 Orders:
- Consider hiring VA for processing
- Upgrade Resend: $20/month
- Add more templates
- Cost: ~₹2,500/month

### 200+ Orders:
- Automate AI generation (API integration)
- Add admin dashboard
- Hire small team
- Cost: ~₹10,000/month

---

## 🎯 Launch Checklist

Before going live:

- [ ] Test FREE sample flow completely
- [ ] Test paid order with real payment
- [ ] Verify emails are being sent
- [ ] Check mobile responsiveness
- [ ] Add real sample photos to gallery
- [ ] Set up orders@preweddingai.com email
- [ ] Create social media accounts
- [ ] Prepare first batch of AI samples
- [ ] Test on different browsers
- [ ] Set up Google Analytics (optional)

---

## 💡 Marketing Tips

1. **Instagram:**
   - Post sample AI photos
   - Before/after comparisons
   - Use hashtags: #prewedding #AIphotos #weddingphotography

2. **Facebook Groups:**
   - Join wedding planning groups
   - Share FREE sample offer
   - Target: Brides/grooms in India

3. **WhatsApp Status:**
   - Share sample work
   - "FREE trial available" message

4. **Wedding Planners:**
   - Offer commission (20%)
   - Give them referral codes

---

## 📞 Support

**Need help?**
- Check troubleshooting section above
- Review Vercel deployment logs
- Check Supabase query logs
- Test in incognito mode

---

## 🎉 You're Ready to Launch!

Your complete PreWeddingAI application is ready to:
✅ Accept FREE sample requests
✅ Process paid orders
✅ Handle payments securely
✅ Send professional emails
✅ Store orders in database
✅ Scale to thousands of customers

**Next Steps:**
1. Complete all setups above
2. Test thoroughly
3. Deploy to Vercel
4. Start marketing!

**Good luck! 🚀**

---

## 📝 File Structure

```
preweddingai/
├── app/
│   ├── api/
│   │   └── orders/
│   │       ├── free-sample/route.ts
│   │       └── paid/route.ts
│   ├── free-sample/page.tsx
│   ├── order/page.tsx
│   ├── success/page.tsx
│   ├── page.tsx (homepage)
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── Navigation.tsx
│   └── Footer.tsx
├── lib/
│   ├── supabase.ts
│   ├── razorpay.ts
│   └── email.ts
├── public/ (add your images here)
├── package.json
├── next.config.js
├── tailwind.config.js
└── .env.local (create this)
```

---

**Made with ❤️ for your entrepreneurial journey!**
