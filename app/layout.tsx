import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PreWeddingAI - AI-Powered Pre-Wedding Photos',
  description: 'Get stunning AI-generated pre-wedding photos in 24 hours. Try FREE sample! No photographer needed.',
  keywords: 'pre-wedding photos, AI photos, wedding photography, Indian wedding, pre-wedding shoot',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
