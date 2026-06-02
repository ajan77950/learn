import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: 'NOVALEARN AI - Learn Faster. Build Smarter. Become Extraordinary.',
  description: 'AI-powered education for creators, developers, entrepreneurs, and future innovators. Master the skills of tomorrow with personalized learning paths.',
  generator: 'v0.app',
  keywords: ['online learning', 'AI education', 'courses', 'programming', 'design', 'data science', 'machine learning'],
  authors: [{ name: 'NOVALEARN AI' }],
  openGraph: {
    title: 'NOVALEARN AI - Learn Faster. Build Smarter. Become Extraordinary.',
    description: 'AI-powered education for creators, developers, entrepreneurs, and future innovators.',
    type: 'website',
    siteName: 'NOVALEARN AI',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NOVALEARN AI',
    description: 'AI-powered education for creators, developers, entrepreneurs, and future innovators.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
