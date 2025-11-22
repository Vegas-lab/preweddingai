import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { sendOrderConfirmationEmail, sendAdminNotification } from '@/lib/email'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()

    // Extract form data
    const groomName = formData.get('groomName') as string
    const brideName = formData.get('brideName') as string
    const email = formData.get('email') as string
    const whatsapp = formData.get('whatsapp') as string
    const weddingDate = formData.get('weddingDate') as string

    // Generate order ID
    const orderId = `FREE${Date.now()}`

    // Store in database
    const { data, error } = await supabase.from('orders').insert([
      {
        id: orderId,
        order_type: 'free_sample',
        groom_name: groomName,
        bride_name: brideName,
        email: email || null,
        whatsapp: whatsapp || null,
        wedding_date: weddingDate || null,
        status: 'pending',
      },
    ]).select()

    if (error) {
      console.error('Database error:', error)
      return NextResponse.json(
        { success: false, error: 'Database error' },
        { status: 500 }
      )
    }

    // Send confirmation email to customer
    const customerEmail = email || whatsapp // Use email if provided, otherwise use whatsapp
    if (customerEmail) {
      await sendOrderConfirmationEmail({
        to: customerEmail,
        orderType: 'free_sample',
        orderId,
        groomName,
        brideName,
        contactDetails: {
          email,
          whatsapp,
        },
      })
    }

    // Send admin notification
    await sendAdminNotification({
      to: process.env.ADMIN_EMAIL || 'orders@preweddingai.com',
      orderType: 'free_sample',
      orderId,
      groomName,
      brideName,
      contactDetails: {
        email,
        whatsapp,
      },
    })

    return NextResponse.json({
      success: true,
      orderId,
      message: 'Order submitted successfully',
    })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { success: false, error: 'Server error' },
      { status: 500 }
    )
  }
}
