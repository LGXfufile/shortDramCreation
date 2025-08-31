import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Providers } from '../components/providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Short Drama Creation | AI-Powered Prompt Optimization',
  description: 'Transform your Chinese scripts into optimized English prompts for AI video generation. Designed for Southeast Asian creators.',
  keywords: 'AI, short drama, prompt optimization, video generation, Southeast Asia, TikTok, Instagram, YouTube',
  authors: [{ name: 'Short Drama Creation Team' }],
  creator: 'Short Drama Creation Platform',
  publisher: 'Short Drama Creation Platform',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: 'Short Drama Creation | AI-Powered Prompt Optimization',
    description: 'Transform your Chinese scripts into optimized English prompts for AI video generation',
    siteName: 'Short Drama Creation',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Short Drama Creation | AI-Powered Prompt Optimization',
    description: 'Transform your Chinese scripts into optimized English prompts for AI video generation',
    creator: '@shortdramacreation',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen bg-background">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  )
}