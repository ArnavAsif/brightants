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

export const revalidate = 60

export default async function HomePage() {
  const featuredItems = await getPortfolioItems({
    publishedOnly: true,
    featuredOnly: true,
    limit: 3,
  })

  return (
    <>
      <Header />
      <main>
        {/* Hero includes stats bar + single marquee ribbon built-in */}
        <Hero />
        <Portfolio items={featuredItems} />
        <ServicesSection />
        <WhyUs />
        <Process />
        <Testimonials />
        <TrustedPartners />
        <Availability />
        <HomepageCTA />
      </main>
      <Footer />
    </>
  )
}
