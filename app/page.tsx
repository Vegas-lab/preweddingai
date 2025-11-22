'use client'

import Link from 'next/link'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'
import {
  Upload,
  Sparkles,
  ShoppingCart,
  Clock,
  Heart,
  Zap,
  DollarSign,
  CheckCircle,
  Star,
} from 'lucide-react'

export default function HomePage() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-cream to-accent/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeIn}>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Get Your Dream <span className="text-gradient">Pre-Wedding Photos</span> - FREE Trial! ✨
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                Upload photos, get 1 FREE AI-generated sample in 24 hours. Love it? Order custom photos!
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/free-sample" className="btn-primary text-center">
                  Get FREE Sample
                </Link>
                <a href="#gallery" className="btn-secondary text-center">
                  View Gallery
                </a>
              </div>
              <div className="flex flex-wrap gap-6 mt-8 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span>500+ Happy Couples</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span>24-Hour Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span>100% Satisfaction</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              {...fadeIn}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-primary to-secondary rounded-3xl shadow-2xl flex items-center justify-center text-white text-center p-8">
                <div>
                  <Heart className="h-20 w-20 mx-auto mb-4 fill-white" />
                  <p className="text-2xl font-semibold">Before/After Slider</p>
                  <p className="text-sm mt-2">AI Magic Demo Coming Soon</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">Get your dream photos in 3 simple steps</p>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              {...fadeIn}
              transition={{ delay: 0.1 }}
              className="card text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Upload Your Photos</h3>
              <p className="text-gray-600">
                Share 3-5 clear photos of both partners
              </p>
              <p className="text-sm text-primary mt-2 font-semibold">Takes 2 minutes</p>
            </motion.div>

            <motion.div
              {...fadeIn}
              transition={{ delay: 0.2 }}
              className="card text-center"
            >
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Get FREE Sample</h3>
              <p className="text-gray-600">
                Beautiful AI photo with watermark
              </p>
              <p className="text-sm text-primary mt-2 font-semibold">Delivered in 24 hours</p>
            </motion.div>

            <motion.div
              {...fadeIn}
              transition={{ delay: 0.3 }}
              className="card text-center"
            >
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingCart className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Order Custom Photos</h3>
              <p className="text-gray-600">
                Love it? Choose your styles & pay
              </p>
              <p className="text-sm text-primary mt-2 font-semibold">Get watermark-free HD photos</p>
            </motion.div>
          </div>

          {/* FREE Sample Preview */}
          <motion.div
            {...fadeIn}
            transition={{ delay: 0.4 }}
            className="mt-12 border-4 border-dashed border-accent rounded-2xl p-8 bg-accent/5"
          >
            <h3 className="text-2xl font-bold text-center mb-6">Your FREE Sample Includes:</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                  <span className="text-lg">Taj Mahal romantic background</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                  <span className="text-lg">Traditional Indian outfits</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                  <span className="text-lg">Professional AI enhancement</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                  <span className="text-lg">High-resolution (watermarked)</span>
                </div>
              </div>
            </div>
            <p className="text-center text-sm text-gray-600 mt-6 bg-yellow-50 p-3 rounded-lg">
              ⚠️ Sample includes 'PreWeddingAI.com' watermark. Paid photos are watermark-free!
            </p>
            <div className="text-center mt-6">
              <Link href="/free-sample" className="btn-primary">
                Get My FREE Sample
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Ready for Custom Photos?</h2>
          <p className="section-subtitle">
            After you love your FREE sample, unlock unlimited customization!
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Single Photo */}
            <motion.div {...fadeIn} className="card">
              <h3 className="text-2xl font-bold mb-2">Single Photo</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-primary">₹299</span>
                <span className="text-gray-600">/photo</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>Choose location, pose, outfits</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>High-resolution (4K)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>No watermark</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>24-hour delivery</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>1 free revision</span>
                </li>
              </ul>
              <Link href="/order?package=single" className="btn-secondary w-full text-center block">
                Order Now
              </Link>
            </motion.div>

            {/* Triple Pack - POPULAR */}
            <motion.div
              {...fadeIn}
              transition={{ delay: 0.1 }}
              className="card border-4 border-primary relative"
            >
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-secondary text-white px-4 py-1 rounded-full text-sm font-bold">
                MOST POPULAR 🔥
              </div>
              <h3 className="text-2xl font-bold mb-2 mt-2">Triple Pack</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-primary">₹799</span>
                <span className="text-gray-400 line-through ml-2">₹897</span>
              </div>
              <p className="text-green-600 font-semibold mb-6">Save ₹98</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>3 different custom photos</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>Mix & match any styles</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>High-resolution (4K)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>No watermark</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>24-hour delivery</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>1 free revision per photo</span>
                </li>
              </ul>
              <Link href="/order?package=triple" className="btn-primary w-full text-center block">
                Most Popular
              </Link>
            </motion.div>

            {/* Premium Pack */}
            <motion.div
              {...fadeIn}
              transition={{ delay: 0.2 }}
              className="card border-4 border-accent relative"
            >
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-accent text-gray-900 px-4 py-1 rounded-full text-sm font-bold">
                BEST VALUE 💎
              </div>
              <h3 className="text-2xl font-bold mb-2 mt-2">Premium Pack</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-primary">₹1,999</span>
                <span className="text-gray-400 line-through ml-2">₹2,990</span>
              </div>
              <p className="text-green-600 font-semibold mb-6">Save ₹991</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>10 different custom photos</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>Unlimited style combinations</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>High-resolution (4K)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>No watermark</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>24-hour delivery</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>1 free revision per photo</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <span>Priority support</span>
                </li>
              </ul>
              <Link href="/order?package=premium" className="btn-primary w-full text-center block">
                Best Value
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sample Gallery */}
      <section id="gallery" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">See The Magic Yourself</h2>
          <p className="section-subtitle">Sample AI-generated pre-wedding photos</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <motion.div
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
                className="relative aspect-square bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl overflow-hidden group cursor-pointer"
              >
                <div className="absolute inset-0 flex items-center justify-center text-white text-center p-8">
                  <div>
                    <Heart className="h-16 w-16 mx-auto mb-4 fill-primary text-primary" />
                    <p className="font-semibold text-gray-700">
                      Sample Photo {i}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">Taj Mahal Theme</p>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-2 text-center text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  With watermark
                </div>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-sm text-gray-600 mt-8 bg-yellow-50 p-4 rounded-lg max-w-2xl mx-auto">
            All samples shown with watermark. Your paid photos are watermark-free!
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Why Choose PreWeddingAI?</h2>

          <div className="grid md:grid-cols-4 gap-8">
            <motion.div {...fadeIn} className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">24-Hour Delivery</h3>
              <p className="text-gray-600">
                Get your photos within 24 hours guaranteed
              </p>
            </motion.div>

            <motion.div {...fadeIn} transition={{ delay: 0.1 }} className="text-center">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">High Face Accuracy</h3>
              <p className="text-gray-600">
                Advanced AI ensures your faces look natural
              </p>
            </motion.div>

            <motion.div {...fadeIn} transition={{ delay: 0.2 }} className="text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-2">No Hidden Costs</h3>
              <p className="text-gray-600">
                Clear pricing, no surprises
              </p>
            </motion.div>

            <motion.div {...fadeIn} transition={{ delay: 0.3 }} className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Free Revisions</h3>
              <p className="text-gray-600">
                1 free revision per photo included
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">What Couples Say</h2>
          <p className="section-subtitle">Real reviews from happy customers</p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Priya & Raj, Mumbai',
                text: 'The FREE sample convinced us! We ordered 10 photos and they\'re amazing. Everyone thinks we actually went to Taj Mahal! 😄',
              },
              {
                name: 'Sneha & Arjun, Bangalore',
                text: 'Got our photos in just 18 hours! The quality is incredible and worth every rupee. Highly recommend!',
              },
              {
                name: 'Riya & Vikram, Delhi',
                text: 'Best decision for our pre-wedding shoot. No photographer needed, and we got photos we couldn\'t have afforded otherwise!',
              },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
                className="card"
              >
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-5 w-5 fill-accent text-accent"
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-primary">{testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Frequently Asked Questions</h2>

          <div className="space-y-6">
            {[
              {
                q: 'How accurate are the faces in AI photos?',
                a: 'Our AI ensures 95%+ face accuracy. The FREE sample lets you verify quality before ordering!',
              },
              {
                q: "What's the watermark on FREE samples?",
                a: "FREE samples have 'PreWeddingAI.com' watermark across the image. All PAID photos are completely watermark-free and HD quality.",
              },
              {
                q: 'Can I request changes to my photos?',
                a: "Yes! Each photo includes 1 free revision. We'll adjust until you're happy with face accuracy.",
              },
              {
                q: 'What photos should I upload?',
                a: 'Upload 3-5 clear, well-lit photos of each person. Front-facing photos work best. Avoid sunglasses or heavy filters.',
              },
              {
                q: 'How long does delivery take?',
                a: "24 hours guaranteed! You'll receive an order confirmation immediately, and photos delivered to your email/WhatsApp within 24 hours.",
              },
              {
                q: "What if I'm not satisfied?",
                a: 'We work with you until faces match perfectly (1 free revision). No refunds after generation starts as each photo is custom-made for you.',
              },
            ].map((faq, i) => (
              <motion.div
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.05 }}
                className="card"
              >
                <h3 className="text-xl font-bold mb-2">{faq.q}</h3>
                <p className="text-gray-700">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8">
            Try our FREE sample today and see the magic for yourself!
          </p>
          <Link href="/free-sample" className="btn-primary bg-white text-primary hover:bg-cream">
            Get Your FREE Sample Now
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
