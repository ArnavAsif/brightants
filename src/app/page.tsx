import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/home/Hero'
import Portfolio from '@/components/home/Portfolio'
import ServicesSection from '@/components/home/Services'
import WhyUs from '@/components/home/WhyUs'
import Process from '@/components/home/Process'
import Testimonials from '@/components/home/Testimonials'
import TrustedPartners from '@/components/home/TrustedPartners'
import Availability from '@/components/home/Availability'
import HomepageCTA from '@/components/home/HomepageCTA'
import { getPortfolioItems } from '@/lib/db'
import { getCmsPageState } from '@/lib/cms-content'

export const revalidate = 60

export default async function HomePage() {
  const [featuredItems, cmsState] = await Promise.all([
    getPortfolioItems({
      publishedOnly: true,
      featuredOnly: true,
      limit: 3,
    }),
    getCmsPageState('home'),
  ])

  const v = cmsState.values

  const renderSection = (sectionId: string) => {
    switch (sectionId) {
      case 'hero':
        return <Hero key="hero" cms={v} />
      case 'portfolio':
        return <Portfolio key="portfolio" items={featuredItems} cms={v} />
      case 'services':
        return <ServicesSection key="services" cms={v} />
      case 'whyus':
        return <WhyUs key="whyus" cms={v} />
      case 'process':
        return <Process key="process" cms={v} />
      case 'testimonials':
        return <Testimonials key="testimonials" cms={v} />
      case 'trusted_partners':
        return <TrustedPartners key="trusted_partners" cms={v} />
      case 'availability':
        return <Availability key="availability" cms={v} pageId="home" />
      case 'cta':
        return <HomepageCTA key="cta" cms={v} />
      default:
        return null
    }
  }

  return (
    <>
      <Header />
      <main>
        {cmsState.visibleSectionIds.map((id) => renderSection(id))}
      </main>
      <Footer />
    </>
  )
}
