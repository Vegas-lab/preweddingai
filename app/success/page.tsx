'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'
import { CheckCircle, Mail, Clock, Sparkles, Heart } from 'lucide-react'

export default function SuccessPage() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get('orderId')
  const orderType = searchParams.get('type') // 'free' or 'paid'
  const [confettiShown, setConfettiShown] = useState(false)

  useEffect(() => {
    // Simple confetti effect
    setConfettiShown(true)
  }, [])

  const deliveryTime = new Date()
  deliveryTime.setHours(deliveryTime.getHours() + 24)

  return (
    <div className="min-h-screen bg-cream">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Success Animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6">
            <CheckCircle className="h-16 w-16 text-green-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Order Confirmed! Your Photos Are Being Created! 🎉
          </h1>
          <p className="text-xl text-gray-600">
            {orderType === 'free'
              ? "Thank you for trying our FREE sample!"
              : "Thank you for your order!"}
          </p>
        </motion.div>

        {/* Order Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card border-4 border-primary mb-8"
        >
          <h2 className="text-2xl font-bold mb-6">Order Details</h2>
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-sm text-gray-600">Order ID</p>
              <p className="text-lg font-bold text-primary">{orderId}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Date & Time</p>
              <p className="text-lg font-semibold">{new Date().toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Package</p>
              <p className="text-lg font-semibold">
                {orderType === 'free' ? 'FREE Sample Photo' : '3 Custom Photos'}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Payment Status</p>
              <p className="text-lg font-semibold flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                {orderType === 'free' ? 'No Payment Required' : 'Successful'}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card mb-8"
        >
          <h2 className="text-2xl font-bold mb-6">Delivery Timeline</h2>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="font-bold">Payment Confirmed</p>
                <p className="text-sm text-gray-600">Just now!</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 animate-pulse">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-bold">Processing Started</p>
                <p className="text-sm text-gray-600">Within 2 hours</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Sparkles className="h-6 w-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="font-bold">AI Generation</p>
                <p className="text-sm text-gray-600">8-18 hours</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="flex-1">
                <p className="font-bold">Quality Check & Review</p>
                <p className="text-sm text-gray-600">20-24 hours</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-bold">Ready & Delivered!</p>
                <p className="text-sm text-gray-600">
                  Photos sent to your email/WhatsApp
                </p>
                <p className="text-sm font-semibold text-primary mt-1">
                  Expected: {deliveryTime.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* What's Next */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card bg-blue-50 mb-8"
        >
          <h2 className="text-2xl font-bold mb-4">What's Next?</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Mail className="h-6 w-6 text-blue-600 mt-0.5" />
              <div>
                <p className="font-semibold">Check your inbox!</p>
                <p className="text-sm text-gray-700">
                  You'll receive updates at your email
                </p>
                <p className="text-sm text-gray-700">
                  Final photos delivered from: <strong>orders@preweddingai.com</strong>
                </p>
              </div>
            </div>

            {orderType === 'free' && (
              <div className="flex items-start gap-3">
                <Heart className="h-6 w-6 text-primary mt-0.5" />
                <div>
                  <p className="font-semibold">Love your FREE sample?</p>
                  <p className="text-sm text-gray-700">
                    Order custom watermark-free photos with YOUR choice of locations, poses, and outfits!
                  </p>
                  <Link href="/order" className="text-primary font-semibold text-sm hover:underline">
                    Explore Custom Packages →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Support Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <h3 className="text-xl font-bold mb-4">Need help or have questions?</h3>
          <a
            href="mailto:orders@preweddingai.com"
            className="btn-secondary inline-block"
          >
            Contact Support
          </a>
          <p className="text-sm text-gray-600 mt-2">Response within 24 hours</p>

          <div className="mt-8 flex justify-center gap-4">
            <Link href="/" className="text-primary hover:underline">
              Back to Home
            </Link>
            {orderType === 'free' && (
              <Link href="/order" className="text-primary hover:underline">
                Order Custom Photos
              </Link>
            )}
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  )
}
