import { Suspense } from 'react'
import type { Metadata } from 'next'
import { Figtree, Roboto } from 'next/font/google'
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics'
import CmsPreviewBridge from '@/components/cms/CmsPreviewBridge'
import PageTransition from '@/components/shared/PageTransition'
import { getSiteSettingsMap } from '@/lib/db'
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

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettingsMap()
  const siteName = settings.site_name?.trim() || 'BrightAnts'
  const defaultTitle =
    settings.seo_title?.trim() ||
    'BrightAnts — Design & Development Support for Agencies'
  const defaultDesc =
    settings.seo_description?.trim() ||
    'BrightAnts provides premium design and development overflow support to agencies and companies. 24-hour turnaround, expert talent, agency-grade quality.'
  const twitterHandle = settings.twitter_handle?.trim() || undefined

  return {
    title: {
      default: defaultTitle,
      template: `%s | ${siteName}`,
    },
    description: defaultDesc,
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
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
    ),
    authors: [{ name: siteName }],
    creator: siteName,
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: 'https://brightants.com',
      siteName,
      title: defaultTitle,
      description: defaultDesc,
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: siteName,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: defaultTitle,
      description: defaultDesc,
      ...(twitterHandle ? { creator: twitterHandle, site: twitterHandle } : {}),
      images: ['/og-image.png'],
    },
    robots: {
      index: true,
      follow: true,
    },
  }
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
        <Suspense fallback={null}>
          <CmsPreviewBridge />
        </Suspense>
        {gaMeasurementId && (
          <Suspense fallback={null}>
            <GoogleAnalytics measurementId={gaMeasurementId} />
          </Suspense>
        )}
      </body>
    </html>
  )
}
