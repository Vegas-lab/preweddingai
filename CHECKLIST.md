# ✅ DEPLOYMENT CHECKLIST - Print This!

## Pre-Deployment Setup (30 minutes)

### ☐ Step 1: Supabase (5 min)
- [ ] Go to https://supabase.com
- [ ] Create account
- [ ] Create new project: "preweddingai"
- [ ] Copy Project URL → `_______________________`
- [ ] Copy anon key → `_______________________`
- [ ] Run SQL to create orders table
- [ ] Verify table created successfully

### ☐ Step 2: Razorpay (5 min)
- [ ] Go to https://razorpay.com
- [ ] Create account
- [ ] Verify email and phone
- [ ] Generate TEST API keys
- [ ] Copy Key ID → `_______________________`
- [ ] Copy Key Secret → `_______________________`

### ☐ Step 3: Resend (10 min)
- [ ] Go to https://resend.com
- [ ] Create account
- [ ] Generate API key
- [ ] Copy API key → `_______________________`
- [ ] (Optional) Add domain for custom email

### ☐ Step 4: GitHub (3 min)
- [ ] Go to https://github.com
- [ ] Create new repository: "preweddingai"
- [ ] Make it public or private
- [ ] Copy repository URL → `_______________________`

### ☐ Step 5: Local Setup (5 min)
- [ ] Open terminal/command prompt
- [ ] Navigate to preweddingai folder
- [ ] Run: `npm install`
- [ ] Create .env.local file
- [ ] Paste all environment variables
- [ ] Run: `npm run dev`
- [ ] Visit http://localhost:3000
- [ ] Verify site loads

### ☐ Step 6: Push to GitHub (2 min)
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin [YOUR_REPO_URL]
git push -u origin main
```

- [ ] Verify code is on GitHub

### ☐ Step 7: Vercel Deploy (5 min)
- [ ] Go to https://vercel.com
- [ ] Import GitHub repository
- [ ] Add ALL environment variables
- [ ] Click Deploy
- [ ] Wait for deployment
- [ ] Copy deployment URL → `_______________________`

---

## Post-Deployment Testing (15 minutes)

### ☐ Test 1: Homepage
- [ ] Visit your Vercel URL
- [ ] Check all sections load
- [ ] Click all navigation links
- [ ] Test on mobile view
- [ ] Verify responsive design

### ☐ Test 2: FREE Sample Flow
- [ ] Click "Get FREE Sample"
- [ ] Upload 3 test photos (groom)
- [ ] Upload 3 test photos (bride)
- [ ] Enter YOUR email/WhatsApp
- [ ] Submit form
- [ ] Check confirmation page shows
- [ ] Check your email for confirmation
- [ ] Check Supabase for new order
- [ ] Verify admin notification email

### ☐ Test 3: Paid Order Flow
- [ ] Click "Order Custom Photos"
- [ ] Select "Triple Pack"
- [ ] Customize 3 photos
- [ ] Fill contact details
- [ ] Click "Proceed to Payment"
- [ ] Use test card: 4111 1111 1111 1111
- [ ] CVV: 123, Date: Any future date
- [ ] Complete payment
- [ ] Check success page shows
- [ ] Check payment in Razorpay dashboard
- [ ] Check order in Supabase

### ☐ Test 4: Email Functionality
- [ ] Verify customer confirmation email received
- [ ] Verify admin notification email received
- [ ] Check email formatting looks good
- [ ] Verify all details are correct

### ☐ Test 5: Mobile Responsiveness
- [ ] Open site on phone
- [ ] Test navigation menu
- [ ] Try uploading photos
- [ ] Fill forms
- [ ] Check text is readable
- [ ] Verify buttons work

---

## Pre-Launch Checklist (1 hour)

### ☐ Content Updates
- [ ] Replace placeholder gallery images
- [ ] Update sample photos (if you have real ones)
- [ ] Verify all text is correct
- [ ] Check for typos
- [ ] Update contact information

### ☐ Email Setup
- [ ] Set up orders@preweddingai.com (if domain ready)
- [ ] Or use temporary email solution
- [ ] Test sending from orders@ email
- [ ] Set up email forwarding to your personal email
- [ ] Create email signature

### ☐ Payment Setup
- [ ] Verify Razorpay in TEST mode
- [ ] Test payment flow again
- [ ] Check webhook URLs (if needed)
- [ ] Verify bank account is linked to Razorpay
- [ ] DO NOT switch to LIVE mode yet

### ☐ Social Media Setup
- [ ] Create Instagram: @preweddingai
- [ ] Create Facebook page
- [ ] Create WhatsApp Business account
- [ ] Prepare 5-10 sample posts
- [ ] Set up bio and profile

### ☐ Operations Prep
- [ ] Set up Ideogram.ai / Leonardo.ai account
- [ ] Practice generating 3 sample images
- [ ] Learn to add watermark in Canva
- [ ] Set up email template for delivery
- [ ] Create WeTransfer account (for large files)
- [ ] Prepare response templates

---

## Launch Day Checklist

### ☐ Final Checks
- [ ] Test site one more time
- [ ] Verify all emails working
- [ ] Check payment gateway
- [ ] Verify database connection
- [ ] Test on different browsers
- [ ] Clear cache and test again

### ☐ Go Live!
- [ ] Change Razorpay to LIVE mode (when ready for real payments)
- [ ] Update environment variables in Vercel
- [ ] Announce on WhatsApp status
- [ ] Post on Instagram
- [ ] Share in Facebook groups
- [ ] Tell friends and family

### ☐ Monitor
- [ ] Check Vercel analytics
- [ ] Monitor Supabase for orders
- [ ] Watch Razorpay for payments
- [ ] Check email regularly
- [ ] Respond to inquiries within 2 hours

---

## First Order Checklist

### ☐ When You Get FREE Sample Order
- [ ] Receive admin notification email
- [ ] Check order details in Supabase
- [ ] Contact customer if photos weren't attached
- [ ] Generate AI photo (Taj Mahal theme)
- [ ] Add watermark: "PreWeddingAI.com"
- [ ] Email to customer from orders@
- [ ] Update order status to "delivered"
- [ ] Ask for feedback/testimonial
- [ ] Post anonymized result on Instagram

### ☐ When You Get PAID Order
- [ ] Receive payment notification
- [ ] Check Razorpay dashboard
- [ ] Verify order details in Supabase
- [ ] Note customization preferences
- [ ] Generate photos according to specs
- [ ] NO watermark on paid photos!
- [ ] Send via email or WeTransfer
- [ ] Update order status
- [ ] Request testimonial
- [ ] Wait for money to settle (2-3 days)
- [ ] 🎉 Celebrate first sale!

---

## Weekly Checklist

### ☐ Every Monday
- [ ] Check Supabase for pending orders
- [ ] Review Razorpay settlements
- [ ] Respond to all emails
- [ ] Plan week's marketing
- [ ] Create content for social media

### ☐ Every Friday
- [ ] Count orders for the week
- [ ] Calculate revenue
- [ ] Review customer feedback
- [ ] Improve processes
- [ ] Plan next week

---

## Monthly Checklist

### ☐ Every Month
- [ ] Export orders from Supabase
- [ ] Calculate total revenue
- [ ] Pay any dues (if hired help)
- [ ] Review conversion rate (FREE to PAID)
- [ ] Improve weakest areas
- [ ] Plan scaling if needed
- [ ] Check all service bills
- [ ] Celebrate progress! 🎉

---

## Troubleshooting Checklist

### ☐ If Site Not Loading
- [ ] Check Vercel deployment status
- [ ] Verify environment variables
- [ ] Check Vercel function logs
- [ ] Try incognito mode
- [ ] Clear browser cache

### ☐ If Emails Not Sending
- [ ] Verify Resend API key
- [ ] Check Vercel function logs
- [ ] Test with different email
- [ ] Check spam folder
- [ ] Verify domain is verified (if using custom)

### ☐ If Payment Failing
- [ ] Check Razorpay mode (TEST/LIVE)
- [ ] Verify API keys are correct
- [ ] Check if keys are in Vercel
- [ ] Try different test card
- [ ] Check browser console errors

### ☐ If Database Error
- [ ] Check Supabase is active
- [ ] Verify table exists
- [ ] Check connection credentials
- [ ] Look at Supabase logs
- [ ] Verify API keys

---

## Notes Section

**Supabase Details:**
URL: _________________________________
Key: _________________________________

**Razorpay Details:**
Key ID: _________________________________
Secret: _________________________________

**Resend Details:**
API Key: _________________________________

**Vercel URL:**
_________________________________

**Domain (when purchased):**
_________________________________

**Important Dates:**
- Launch Date: _____________
- First Order: _____________
- 10th Order: _____________
- 100th Order: _____________

---

**Print this checklist and check off items as you complete them!**

**Good luck! 🚀**
