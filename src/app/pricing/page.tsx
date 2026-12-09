import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PricingPageClient from './PricingPageClient'
import { getCmsPageState } from '@/lib/cms-content'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Transparent monthly retainers and project-based pricing for agencies. Expert design and development support with 24h turnaround.',
}

export default async function PricingPage() {
  const cmsState = await getCmsPageState('pricing')

  return (
    <>
      <Header />
      <main style={{ backgroundColor: '#1a191c' }}>
        <PricingPageClient
          cms={cmsState.values}
          visibleSectionIds={cmsState.visibleSectionIds}
        />
      </main>
      <Footer />
    </>
  )
}
