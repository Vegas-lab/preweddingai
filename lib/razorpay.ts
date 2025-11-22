import Razorpay from 'razorpay'
import crypto from 'crypto'

const razorpay = new Razorpay({
  key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
})

export interface CreateOrderParams {
  amount: number // in INR
  packageType: string
  customerName: string
}

export async function createRazorpayOrder(params: CreateOrderParams) {
  const { amount, packageType, customerName } = params

  try {
    const order = await razorpay.orders.create({
      amount: amount * 100, // Razorpay expects amount in paise
      currency: 'INR',
      receipt: `receipt_${Date.now()}`,
      notes: {
        package: packageType,
        customer: customerName,
      },
    })

    return { success: true, order }
  } catch (error) {
    console.error('Razorpay order creation error:', error)
    return { success: false, error }
  }
}

export function verifyRazorpaySignature(
  orderId: string,
  paymentId: string,
  signature: string
): boolean {
  const text = `${orderId}|${paymentId}`
  const generated_signature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
    .update(text)
    .digest('hex')

  return generated_signature === signature
}

export const PACKAGE_PRICES = {
  single: 299,
  triple: 799,
  premium: 1999,
}
