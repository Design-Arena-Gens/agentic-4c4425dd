import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI YouTube Shorts Automation',
  description: 'Automate YouTube Shorts creation with AI',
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
