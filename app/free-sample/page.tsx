'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { useDropzone } from 'react-dropzone'
import { Upload, X, CheckCircle, Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'

interface PhotoFile extends File {
  preview?: string
}

export default function FreeSamplePage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [groomPhotos, setGroomPhotos] = useState<PhotoFile[]>([])
  const [bridePhotos, setBridePhotos] = useState<PhotoFile[]>([])
  const [formData, setFormData] = useState({
    groomName: '',
    brideName: '',
    email: '',
    whatsapp: '',
    weddingDate: '',
    agreeTerms: false,
    agreeWatermark: false,
  })

  const onDropGroom = (acceptedFiles: File[]) => {
    const filesWithPreview = acceptedFiles.map((file) =>
      Object.assign(file, {
        preview: URL.createObjectURL(file),
      })
    )
    setGroomPhotos((prev) => [...prev, ...filesWithPreview])
  }

  const onDropBride = (acceptedFiles: File[]) => {
    const filesWithPreview = acceptedFiles.map((file) =>
      Object.assign(file, {
        preview: URL.createObjectURL(file),
      })
    )
    setBridePhotos((prev) => [...prev, ...filesWithPreview])
  }

  const {
    getRootProps: getGroomRootProps,
    getInputProps: getGroomInputProps,
    isDragActive: isGroomDragActive,
  } = useDropzone({
    onDrop: onDropGroom,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png'] },
    maxSize: 5242880, // 5MB
  })

  const {
    getRootProps: getBrideRootProps,
    getInputProps: getBrideInputProps,
    isDragActive: isBrideDragActive,
  } = useDropzone({
    onDrop: onDropBride,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png'] },
    maxSize: 5242880, // 5MB
  })

  const removePhoto = (type: 'groom' | 'bride', index: number) => {
    if (type === 'groom') {
      setGroomPhotos((prev) => prev.filter((_, i) => i !== index))
    } else {
      setBridePhotos((prev) => prev.filter((_, i) => i !== index))
    }
  }

  const handleSubmit = async () => {
    // Validation
    if (!formData.groomName || !formData.brideName) {
      alert('Please enter both names')
      return
    }
    if (!formData.email && !formData.whatsapp) {
      alert('Please provide at least email or WhatsApp')
      return
    }
    if (!formData.agreeTerms || !formData.agreeWatermark) {
      alert('Please agree to both checkboxes')
      return
    }
    if (groomPhotos.length < 3 || bridePhotos.length < 3) {
      alert('Please upload at least 3 photos for each person')
      return
    }

    setLoading(true)

    try {
      // Create form data
      const submitData = new FormData()
      submitData.append('orderType', 'free_sample')
      submitData.append('groomName', formData.groomName)
      submitData.append('brideName', formData.brideName)
      submitData.append('email', formData.email)
      submitData.append('whatsapp', formData.whatsapp)
      submitData.append('weddingDate', formData.weddingDate)

      // Add photos
      groomPhotos.forEach((file, index) => {
        submitData.append(`groomPhoto${index}`, file)
      })
      bridePhotos.forEach((file, index) => {
        submitData.append(`bridePhoto${index}`, file)
      })

      // Submit to API
      const response = await fetch('/api/orders/free-sample', {
        method: 'POST',
        body: submitData,
      })

      const result = await response.json()

      if (result.success) {
        // Redirect to success page with order ID
        router.push(`/success?orderId=${result.orderId}&type=free`)
      } else {
        alert('Error submitting order. Please try again.')
      }
    } catch (error) {
      console.error('Submit error:', error)
      alert('Error submitting order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream">
      <Navigation />

      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-4">
            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-primary' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-primary text-white' : 'bg-gray-300'}`}>
                1
              </div>
              <span className="hidden md:block font-semibold">Upload Photos</span>
            </div>
            <div className="w-12 h-1 bg-gray-300">
              <div className={`h-full bg-primary transition-all ${step >= 2 ? 'w-full' : 'w-0'}`} />
            </div>
            <div className={`flex items-center gap-2 ${step >= 2 ? 'text-primary' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-primary text-white' : 'bg-gray-300'}`}>
                2
              </div>
              <span className="hidden md:block font-semibold">Contact Details</span>
            </div>
          </div>
        </div>

        {/* Step 1: Upload Photos */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Get Your FREE AI Pre-Wedding Photo! 🎁
              </h1>
              <p className="text-xl text-gray-600">
                Upload photos and see the magic in 24 hours. No credit card needed!
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* Groom Photos */}
              <div className="card">
                <h3 className="text-2xl font-bold mb-4">Groom's Photos</h3>
                <div
                  {...getGroomRootProps()}
                  className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                    isGroomDragActive
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-300 hover:border-primary'
                  }`}
                >
                  <input {...getGroomInputProps()} />
                  <Upload className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-lg font-semibold mb-2">
                    {isGroomDragActive ? 'Drop photos here' : 'Upload 3-5 clear photos'}
                  </p>
                  <p className="text-sm text-gray-600">JPG, PNG (max 5MB each)</p>
                </div>

                <div className="mt-4 space-y-2">
                  <p className="font-semibold text-sm">Tips for best results:</p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>✓ Front-facing photos</li>
                    <li>✓ Good lighting</li>
                    <li>✓ No sunglasses</li>
                    <li>✓ Clear face visible</li>
                  </ul>
                </div>

                {groomPhotos.length > 0 && (
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {groomPhotos.map((file, index) => (
                      <div key={index} className="relative aspect-square">
                        <img
                          src={file.preview}
                          alt={`Groom ${index + 1}`}
                          className="w-full h-full object-cover rounded-lg"
                        />
                        <button
                          onClick={() => removePhoto('groom', index)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <p className="text-sm text-gray-600 mt-2">
                  {groomPhotos.length} photo{groomPhotos.length !== 1 ? 's' : ''} uploaded
                </p>
              </div>

              {/* Bride Photos */}
              <div className="card">
                <h3 className="text-2xl font-bold mb-4">Bride's Photos</h3>
                <div
                  {...getBrideRootProps()}
                  className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                    isBrideDragActive
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-300 hover:border-primary'
                  }`}
                >
                  <input {...getBrideInputProps()} />
                  <Upload className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-lg font-semibold mb-2">
                    {isBrideDragActive ? 'Drop photos here' : 'Upload 3-5 clear photos'}
                  </p>
                  <p className="text-sm text-gray-600">JPG, PNG (max 5MB each)</p>
                </div>

                <div className="mt-4 space-y-2">
                  <p className="font-semibold text-sm">Tips for best results:</p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>✓ Front-facing photos</li>
                    <li>✓ Good lighting</li>
                    <li>✓ No sunglasses</li>
                    <li>✓ Clear face visible</li>
                  </ul>
                </div>

                {bridePhotos.length > 0 && (
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {bridePhotos.map((file, index) => (
                      <div key={index} className="relative aspect-square">
                        <img
                          src={file.preview}
                          alt={`Bride ${index + 1}`}
                          className="w-full h-full object-cover rounded-lg"
                        />
                        <button
                          onClick={() => removePhoto('bride', index)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <p className="text-sm text-gray-600 mt-2">
                  {bridePhotos.length} photo{bridePhotos.length !== 1 ? 's' : ''} uploaded
                </p>
              </div>
            </div>

            {/* FREE Sample Details */}
            <div className="card bg-blue-50 border-2 border-blue-200 mb-8">
              <div className="flex items-start gap-4">
                <div className="bg-blue-500 text-white p-2 rounded-full">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3">Your FREE Sample Details:</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-700">🕌 <strong>Location:</strong> Taj Mahal Background</p>
                      <p className="text-gray-700">💑 <strong>Pose:</strong> Standing Together</p>
                    </div>
                    <div>
                      <p className="text-gray-700">👔 <strong>Outfits:</strong> Traditional (Sherwani + Red Lehenga)</p>
                      <p className="text-gray-700">💖 <strong>Mood:</strong> Romantic</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mt-3">⚡ <strong>Delivery:</strong> 24 hours to your email/WhatsApp</p>
                  <p className="text-sm text-yellow-700 mt-3 bg-yellow-100 p-2 rounded">
                    ⚠️ Watermark: 'PreWeddingAI.com' (removed in paid photos)
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={() => setStep(2)}
                disabled={groomPhotos.length < 3 || bridePhotos.length < 3}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue to Contact Details
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Contact Details */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Where should we send your FREE photo?
              </h1>
            </div>

            <div className="card max-w-2xl mx-auto">
              <div className="space-y-6">
                {/* Names */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Groom's Name *
                    </label>
                    <input
                      type="text"
                      value={formData.groomName}
                      onChange={(e) =>
                        setFormData({ ...formData, groomName: e.target.value })
                      }
                      className="input-field"
                      placeholder="Enter groom's name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Bride's Name *
                    </label>
                    <input
                      type="text"
                      value={formData.brideName}
                      onChange={(e) =>
                        setFormData({ ...formData, brideName: e.target.value })
                      }
                      className="input-field"
                      placeholder="Enter bride's name"
                    />
                  </div>
                </div>

                {/* Contact Methods */}
                <div>
                  <label className="block text-sm font-semibold mb-3">
                    Choose Delivery Method: (at least one required) *
                  </label>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <input type="checkbox" id="emailCheck" className="w-4 h-4" />
                        <label htmlFor="emailCheck" className="font-medium">
                          📧 Email
                        </label>
                      </div>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="input-field"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <input type="checkbox" id="whatsappCheck" className="w-4 h-4" />
                        <label htmlFor="whatsappCheck" className="font-medium">
                          📱 WhatsApp
                        </label>
                      </div>
                      <input
                        type="tel"
                        value={formData.whatsapp}
                        onChange={(e) =>
                          setFormData({ ...formData, whatsapp: e.target.value })
                        }
                        className="input-field"
                        placeholder="+91 __________"
                      />
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    We'll send your photo here in 24 hours!
                  </p>
                </div>

                {/* Wedding Date */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Wedding Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={formData.weddingDate}
                    onChange={(e) =>
                      setFormData({ ...formData, weddingDate: e.target.value })
                    }
                    className="input-field"
                  />
                  <p className="text-sm text-gray-600 mt-1">
                    Helps us understand your timeline
                  </p>
                </div>

                {/* Checkboxes */}
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      id="terms"
                      checked={formData.agreeTerms}
                      onChange={(e) =>
                        setFormData({ ...formData, agreeTerms: e.target.checked })
                      }
                      className="mt-1 w-4 h-4"
                    />
                    <label htmlFor="terms" className="text-sm">
                      I agree to Terms of Service and Privacy Policy *
                    </label>
                  </div>
                  <div className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      id="watermark"
                      checked={formData.agreeWatermark}
                      onChange={(e) =>
                        setFormData({ ...formData, agreeWatermark: e.target.checked })
                      }
                      className="mt-1 w-4 h-4"
                    />
                    <label htmlFor="watermark" className="text-sm">
                      I understand the FREE sample includes watermark *
                    </label>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(1)}
                    className="btn-secondary flex-1"
                    disabled={loading}
                  >
                    Back
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="btn-primary flex-1 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      'Generate My FREE Sample'
                    )}
                  </button>
                </div>

                <p className="text-center text-sm text-gray-600">
                  🔒 Secure & Private | ⚡ 24-Hour Delivery | 💯 No Credit Card Required
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      <Footer />
    </div>
  )
}
