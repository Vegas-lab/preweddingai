# ⚡ QUICK START - Deploy in 30 Minutes!
orders@preweddingai.com
vegas@preweddingai

## 🎯 Goal: Get PreWeddingAI Live TODAY

Follow these steps in order. Each takes 5-10 minutes.

---

## ✅ Step 1: Supabase Setup (5 minutes)

1. Visit: https://supabase.com
2. Click "Start your project"
3. Sign in with GitHub
4. Click "New project"
5. Fill in:
   - Name: `preweddingai`
   - Database Password: (create strong password, SAVE IT!) vegas@preweddingai
   - Region: `Southeast Asia (Singapore)`
6. Click "Create new project" (wait 2 minutes)

7. **Get your keys:**
   - Go to Settings (⚙️) → API
   - Copy `Project URL` → Save as `SUPABASE_URL` https://kwdefavtbdsvwqppkszn.supabase.co
   - Copy `anon` `public` key → Save as `SUPABASE_KEY` eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt3ZGVmYXZ0YmRzdndxcHBrc3puIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM4MzAxMjksImV4cCI6MjA3OTQwNjEyOX0.OtdurD9sFeFzKU6qvblzZKq1XpyFRCLm4M3kF5c4NOQ

8. **Create database table:**
   - Click "SQL Editor" (left sidebar)
   - Click "New query"
   - Paste this:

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

9. Click "Run" (bottom right)
10. You should see "Success. No rows returned"

**DONE!** ✅ Save these somewhere safe:
- SUPABASE_URL: `https://xxxxx.supabase.co`
- SUPABASE_KEY: `eyJhbGc...`

---

## ✅ Step 2: Razorpay Setup (5 minutes)

1. Visit: https://razorpay.com
2. Click "Sign Up"
3. Fill business details
4. Verify email and phone
5. Go to Settings → API Keys
6. Click "Generate Test Key"
7. Copy both:
   - Key ID → Save as `RAZORPAY_KEY_ID`
   - Key Secret → Save as `RAZORPAY_SECRET`

**DONE!** ✅ Save:
- RAZORPAY_KEY_ID: `rzp_test_xxxxx` rzp_test_Riu6O0DMDawiU1
- RAZORPAY_SECRET: `xxxxx` aYZhQX1FIGjOWs28vz8dzDoI

---

## ✅ Step 3: Resend Email Setup (10 minutes)

1. Visit: https://resend.com
2. Sign up with GitHub
3. Click "API Keys"
4. Create API Key
5. Copy key → Save as `RESEND_KEY` re_7XTyWmzv_QEtq7sqdjRw67ZEiPiHirjGq

**For now, use this setup (simplest):**
- You'll send from `onboarding@resend.dev` (works immediately)
- Later: Add custom domain for `orders@preweddingai.com`

**DONE!** ✅ Save:
- RESEND_KEY: `re_xxxxx`

---

## ✅ Step 4: Push to GitHub (3 minutes)

1. Go to: https://github.com
2. Click "New repository"
3. Name: `preweddingai`
4. Click "Create repository"

5. **In terminal (on your computer):**

```bash
cd /mnt/user-data/outputs/preweddingai

git init
git add .
git commit -m "Initial commit - PreWeddingAI"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/preweddingai.git
git push -u origin main
```

**DONE!** ✅

---

## ✅ Step 5: Deploy to Vercel (5 minutes)

1. Visit: https://vercel.com
2. Sign in with GitHub
3. Click "Add New..." → "Project"
4. Find `preweddingai` repository
5. Click "Import"

6. **Add Environment Variables:**

Click "Environment Variables" and add:

```
NEXT_PUBLIC_SUPABASE_URL = https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJhbGc...
NEXT_PUBLIC_RAZORPAY_KEY_ID = rzp_test_xxxxx
RAZORPAY_KEY_SECRET = xxxxx
RESEND_API_KEY = re_xxxxx
NEXT_PUBLIC_APP_URL = https://preweddingai.vercel.app
ADMIN_EMAIL = your-email@gmail.com
```

7. Click "Deploy"
8. Wait 2-3 minutes

**DONE!** ✅

Your site is LIVE at: `https://preweddingai.vercel.app`

---

## ✅ Step 6: Test Everything (5 minutes)

1. Visit your site: `https://preweddingai.vercel.app`

2. **Test FREE Sample:**
   - Click "Get FREE Sample"
   - Upload 3 test photos (any couple photos)
   - Fill form with YOUR email
   - Submit
   - Check your email (should receive confirmation)
   - Check Supabase (should see order in database)

3. **Test Paid Order:**
   - Click "Order Custom Photos"
   - Select package
   - Fill form
   - Pay with test card: `4111 1111 1111 1111`
   - Any future date, any CVV
   - Should redirect to success page

**All working?** 🎉 **YOU'RE LIVE!**

---

## 📋 What You Have Now

✅ Fully functional website
✅ FREE sample collection
✅ Paid order processing
✅ Email notifications
✅ Database storage
✅ Payment gateway
✅ Mobile responsive
✅ Professional design

**Cost so far: ₹0** (all using free tiers!)

---

## 🚀 Optional: Add Custom Domain (Later)

**When ready to buy `preweddingai.com`:**

1. Buy domain from GoDaddy/Hostinger (₹500-800)
2. In Vercel → Project Settings → Domains
3. Add `preweddingai.com`
4. Update DNS at domain provider:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   ```
5. Wait 24-48 hours for propagation

---

## 📧 Email Setup (Temporary vs Permanent)

### Temporary (Working Now):
- Emails send from: `onboarding@resend.dev`
- Works perfectly for testing
- FREE forever
- Use this to start!

### Permanent (Add Later):
1. Buy domain: `preweddingai.com`
2. In Resend → Domains → "Add Domain"
3. Add: `preweddingai.com`
4. Update DNS records (they'll show you)
5. Verify domain
6. Now emails send from: `orders@preweddingai.com`

---

## 🎯 Your First Order Workflow

When you get your first FREE sample request:

1. **Check Email:**
   - You'll receive: "New FREE SAMPLE Order - #FREE123..."
   - Contains: Customer names, contact, photos uploaded

2. **Download Customer Photos:**
   - Photos are NOT stored (as per your requirement)
   - But email contains customer email/WhatsApp
   - Contact customer: "Please share photos again via WhatsApp"
   - Or: Update code to attach photos to admin email

3. **Generate Photo:**
   - Use Ideogram.ai / Leonardo.ai
   - Create Taj Mahal background scene
   - Traditional outfits as described

4. **Add Watermark:**
   - Open in Canva
   - Add text: "PreWeddingAI.com"
   - Diagonal, 50% opacity
   - Export as JPG

5. **Send to Customer:**
   - Email from: `your-email@gmail.com`
   - Subject: "Your FREE Sample is Ready! - Order #FREE123"
   - Attach photo
   - Or use WeTransfer link

**Delivery time: 24 hours max**

---

## 💰 When You Get Paid Order

1. **You receive:**
   - Email: "New PAID Order - ₹799"
   - Razorpay dashboard shows payment
   - Money goes to your bank (2-3 days)

2. **Generate photos as per customization**
3. **Send watermark-FREE photos**
4. **Money is yours!** 🎉

---

## 📊 Tracking Orders

**Supabase Dashboard:**
- Real-time order list
- Filter by status
- Export as CSV

**Razorpay Dashboard:**
- Payment history
- Settlement status
- Transaction reports

---

## 🐛 Common Issues & Fixes

### "Build failed on Vercel"
- Check all environment variables are added
- No typos in variable names
- Redeploy after adding variables

### "Email not received"
- Check spam folder
- Verify RESEND_API_KEY is correct
- Check Vercel function logs

### "Payment not working"
- Ensure using TEST mode Razorpay keys
- Try test card: 4111 1111 1111 1111
- Check browser console for errors

### "Database error"
- Verify Supabase table was created
- Check SUPABASE_URL and KEY
- Test connection in Supabase dashboard

---

## 🎉 YOU'RE LIVE!

**Your website is now:**
- ✅ Taking FREE sample requests
- ✅ Processing paid orders
- ✅ Sending emails
- ✅ Storing data
- ✅ Accepting payments

**Share your link:**
`https://preweddingai.vercel.app`

**Start marketing:**
- WhatsApp status
- Instagram
- Facebook groups
- Wedding planning forums

---

## 📈 Next Steps (Optional)

1. **Add sample photos to gallery**
2. **Create Instagram account**
3. **Make WhatsApp Business account**
4. **Prepare AI generation templates**
5. **Create customer showcase**

---

## 💡 Pro Tips

**Week 1:**
- Get 5-10 FREE samples done perfectly
- Ask customers for feedback
- Post testimonials

**Week 2:**
- First paid order → celebrate!
- Improve based on feedback
- Add more location options

**Month 1:**
- Aim for 50 FREE samples
- Convert 20% to paid (10 orders)
- Revenue: ~₹5,000-10,000

**Month 2:**
- Scale up marketing
- Hire VA if needed
- Automate more

---

**CONGRATULATIONS! You just deployed a complete business application! 🚀**

Need help? Check the main README.md for detailed troubleshooting.
