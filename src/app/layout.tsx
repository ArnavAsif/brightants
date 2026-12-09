import { Suspense } from 'react'
import type { Metadata } from 'next'
import { Figtree, Roboto } from 'next/font/google'
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics'
import PageTransition from '@/components/shared/PageTransition'
import './globals.css'

const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

const roboto = Roboto({
  subsets: ['latin'],
  variable: '--font-roboto',
  weight: ['300', '400', '500'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'BrightAnts — Design & Development Support for Agencies',
    template: '%s | BrightAnts',
  },
  description:
    'BrightAnts provides premium design and development overflow support to agencies and companies. 24-hour turnaround, expert talent, agency-grade quality.',
  keywords: [
    'design support',
    'development agency',
    'overflow design',
    'UX design',
    'web design',
    'Shopify development',
    'CRO design',
    'design systems',
  ],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  authors: [{ name: 'BrightAnts' }],
  creator: 'BrightAnts',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://brightants.com',
    siteName: 'BrightAnts',
    title: 'BrightAnts — Design & Development Support for Agencies',
    description:
      'Premium design and development overflow support. 24-hour turnaround, expert talent, agency-grade quality.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'BrightAnts',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BrightAnts — Design & Development Support',
    description: 'Premium design and development overflow support for agencies.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
    ?.trim()
    .replace(/^["']+|["']+$/g, '')
    .trim()

  return (
    <html lang="en" className={`${figtree.variable} ${roboto.variable}`}>
      <body className="bg-base text-text antialiased">
        <PageTransition>{children}</PageTransition>
        {gaMeasurementId && (
          <Suspense fallback={null}>
            <GoogleAnalytics measurementId={gaMeasurementId} />
          </Suspense>
        )}
      </body>
    </html>
  )
}
