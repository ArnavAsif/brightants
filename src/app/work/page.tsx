import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import WorkPageClient from './WorkPageClient'
import { getPortfolioItems } from '@/lib/db'
import { getCmsPageState } from '@/lib/cms-content'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Our Work',
  description: 'Browse BrightAnts portfolio — web design, UX, Shopify, CRO, and design systems work for agencies and brands worldwide.',
}

export default async function WorkPage() {
  const [items, cmsState] = await Promise.all([
    getPortfolioItems({ publishedOnly: true }),
    getCmsPageState('work'),
  ])

  return (
    <>
      <Header />
      <main>
        <WorkPageClient
          items={items}
          cms={cmsState.values}
          visibleSectionIds={cmsState.visibleSectionIds}
        />
      </main>
      <Footer />
    </>
  )
}
