import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

interface SendOrderEmailParams {
  to: string
  orderType: 'free_sample' | 'paid'
  orderId: string
  groomName: string
  brideName: string
  contactDetails: {
    email?: string
    whatsapp?: string
  }
  customizations?: any
  amount?: number
}

export async function sendOrderConfirmationEmail(params: SendOrderEmailParams) {
  const {
    to,
    orderType,
    orderId,
    groomName,
    brideName,
    contactDetails,
    customizations,
    amount,
  } = params

  const subject =
    orderType === 'free_sample'
      ? `FREE Sample Order Confirmed - ${orderId}`
      : `Order Confirmed - ${orderId} - ₹${amount}`

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #B76E79 0%, #8B0000 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #fff; padding: 30px; border: 1px solid #ddd; }
          .order-details { background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .timeline { margin: 20px 0; }
          .timeline-item { display: flex; align-items: center; margin: 10px 0; }
          .timeline-icon { width: 24px; height: 24px; background: #B76E79; border-radius: 50%; margin-right: 10px; display: flex; align-items: center; justify-content: center; color: white; font-size: 12px; }
          .footer { background: #2C2C2C; color: white; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; }
          .btn { display: inline-block; background: #B76E79; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; margin: 10px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎉 Order Confirmed!</h1>
            <p>Your ${orderType === 'free_sample' ? 'FREE Sample' : 'Custom Photos'} ${orderType === 'free_sample' ? 'is' : 'are'} Being Created</p>
          </div>
          
          <div class="content">
            <h2>Hi ${groomName} & ${brideName}! 👋</h2>
            <p>Thank you for choosing PreWeddingAI! We're excited to create your beautiful AI-generated ${orderType === 'free_sample' ? 'sample photo' : 'photos'}.</p>
            
            <div class="order-details">
              <h3>Order Details:</h3>
              <p><strong>Order ID:</strong> ${orderId}</p>
              <p><strong>Names:</strong> ${groomName} & ${brideName}</p>
              ${amount ? `<p><strong>Amount Paid:</strong> ₹${amount}</p>` : ''}
              ${contactDetails.email ? `<p><strong>Email:</strong> ${contactDetails.email}</p>` : ''}
              ${contactDetails.whatsapp ? `<p><strong>WhatsApp:</strong> ${contactDetails.whatsapp}</p>` : ''}
            </div>

            <h3>What Happens Next:</h3>
            <div class="timeline">
              <div class="timeline-item">
                <div class="timeline-icon">✓</div>
                <div><strong>Order Received</strong> - Just now!</div>
              </div>
              <div class="timeline-item">
                <div class="timeline-icon">⏳</div>
                <div><strong>Processing Started</strong> - Within 2 hours</div>
              </div>
              <div class="timeline-item">
                <div class="timeline-icon">⏳</div>
                <div><strong>AI Generation</strong> - 8-18 hours</div>
              </div>
              <div class="timeline-item">
                <div class="timeline-icon">⏳</div>
                <div><strong>Quality Check</strong> - 20-24 hours</div>
              </div>
              <div class="timeline-item">
                <div class="timeline-icon">⏳</div>
                <div><strong>Delivered!</strong> - Link sent to your email/WhatsApp</div>
              </div>
            </div>

            ${orderType === 'free_sample' ? `
              <p><strong>📝 Your FREE Sample Includes:</strong></p>
              <ul>
                <li>Taj Mahal romantic background</li>
                <li>Traditional Indian outfits</li>
                <li>Professional AI enhancement</li>
                <li>High-resolution with watermark</li>
              </ul>
              <p><em>Note: FREE sample includes 'PreWeddingAI.com' watermark. Love it? Order custom watermark-free photos!</em></p>
            ` : ''}

            <p><strong>Expected Delivery:</strong> Within 24 hours</p>
            <p><strong>Delivery Method:</strong> Email from orders@preweddingai.com</p>

            <p>Questions? Simply reply to this email and we'll help you within 24 hours!</p>

            <a href="${process.env.NEXT_PUBLIC_APP_URL}" class="btn">Visit PreWeddingAI.com</a>
          </div>

          <div class="footer">
            <p>© 2025 PreWeddingAI.com - All rights reserved</p>
            <p>Made with ❤️ in India</p>
            <p>orders@preweddingai.com</p>
          </div>
        </div>
      </body>
    </html>
  `

  try {
    const { data, error } = await resend.emails.send({
      from: 'PreWeddingAI <orders@preweddingai.com>',
      to: [to],
      subject,
      html,
    })

    if (error) {
      console.error('Email send error:', error)
      return { success: false, error }
    }

    return { success: true, data }
  } catch (error) {
    console.error('Email send exception:', error)
    return { success: false, error }
  }
}

export async function sendAdminNotification(params: SendOrderEmailParams) {
  const {
    orderType,
    orderId,
    groomName,
    brideName,
    contactDetails,
    customizations,
    amount,
  } = params

  const html = `
    <!DOCTYPE html>
    <html>
      <body style="font-family: Arial, sans-serif;">
        <h2>🔔 New Order Received!</h2>
        <p><strong>Order Type:</strong> ${orderType === 'free_sample' ? 'FREE SAMPLE' : 'PAID ORDER'}</p>
        <p><strong>Order ID:</strong> ${orderId}</p>
        <p><strong>Names:</strong> ${groomName} & ${brideName}</p>
        ${amount ? `<p><strong>Amount:</strong> ₹${amount}</p>` : ''}
        <p><strong>Email:</strong> ${contactDetails.email || 'Not provided'}</p>
        <p><strong>WhatsApp:</strong> ${contactDetails.whatsapp || 'Not provided'}</p>
        ${customizations ? `<p><strong>Customizations:</strong> <pre>${JSON.stringify(customizations, null, 2)}</pre></p>` : ''}
        <hr>
        <p><strong>Action Required:</strong> Generate photos and send to customer within 24 hours!</p>
      </body>
    </html>
  `

  try {
    await resend.emails.send({
      from: 'PreWeddingAI System <orders@preweddingai.com>',
      to: [process.env.ADMIN_EMAIL || 'orders@preweddingai.com'],
      subject: `🔔 New ${orderType === 'free_sample' ? 'FREE SAMPLE' : 'PAID'} Order - ${orderId}`,
      html,
    })
  } catch (error) {
    console.error('Admin notification error:', error)
  }
}
