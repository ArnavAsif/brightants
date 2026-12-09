import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Availability from '@/components/home/Availability'
import ServicePill from '@/components/services/ServicePill'
import SeeOurWorks from '@/components/services/SeeOurWorks'
import { getPortfolioItems } from '@/lib/db'
import { SERVICES_LIST } from '@/lib/services-data'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'Explore BrightAnts services — Graphics Design, Digital Media Design, UI and UX, Web Design, and WordPress development tailored to elevate your brand.',
}

export default async function ServicesPage() {
  const portfolioItems = await getPortfolioItems({ publishedOnly: true })

  return (
    <>
      <Header />
      <main className="bg-[#1a191c]">
        {/* Hero */}
        <section
          className="relative overflow-hidden bg-[#1a191c]"
          style={{
            paddingTop: 'clamp(7rem, 12vw, 10rem)',
            paddingBottom: 'clamp(3rem, 6vw, 5rem)',
          }}
        >
          {/* Ambient Brand Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-16 w-[460px] h-[460px] rounded-full opacity-90"
            style={{
              background:
                'radial-gradient(circle, rgba(232,35,26,0.16) 0%, transparent 70%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 w-[520px] h-[520px] rounded-full opacity-90"
            style={{
              background:
                'radial-gradient(circle, rgba(26,86,200,0.18) 0%, transparent 70%)',
            }}
          />

          <div className="container-site relative text-center">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 text-[13px] sm:text-[14px] font-medium text-[#A8A6B8] mb-5"
            >
              <Link href="/" className="hover:text-[#F0EFFF] transition-colors">
                Home
              </Link>
              <span aria-hidden="true" className="text-[#6A6878]">
                &gt;
              </span>
              <span className="text-[#F0EFFF]">Services</span>
            </nav>

            <h1 className="type-hero text-[#F0EFFF] mb-5">
              Our <span className="text-grad-br">Services</span>
            </h1>
            <p className="type-lead text-[#A8A6B8] max-w-2xl mx-auto">
              Creative design and development solutions crafted to help your
              brand stand out, connect with your audience, and convert.
            </p>
          </div>
        </section>

        {/* Alternating Service Cards */}
        <section
          className="relative bg-[#201f23] border-t border-white/[0.06]"
          style={{
            paddingTop: 'clamp(3rem, 6vw, 5rem)',
            paddingBottom: 'clamp(4rem, 8vw, 7rem)',
          }}
        >
          <div className="container-site">
            <div className="flex flex-col gap-8 md:gap-10">
              {SERVICES_LIST.map((service, index) => {
                const isReversed = index % 2 !== 0
                const accentHex =
                  service.accent === 'blue' ? '#1A56C8' : '#E8231A'

                return (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group relative block rounded-2xl p-[1.5px] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
                  >
                    {/* Resting subtle full-card border */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-2xl bg-white/[0.08] transition-opacity duration-500 group-hover:opacity-0"
                    />

                    {/* Full-card brand gradient border on hover */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background:
                          service.accent === 'blue'
                            ? 'linear-gradient(135deg, #1A56C8 0%, #4A7DE8 45%, #E8231A 100%)'
                            : 'linear-gradient(135deg, #E8231A 0%, #F04840 45%, #1A56C8 100%)',
                      }}
                    />

                    {/* Card Inner Surface */}
                    <div className="relative rounded-[14.5px] bg-[#1a191c] p-6 sm:p-8 lg:p-12 overflow-hidden transition-colors duration-500 group-hover:bg-[#191b24]">
                      {/* Subtle corner glow on hover */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{
                          background: `radial-gradient(circle, ${accentHex}22 0%, transparent 70%)`,
                        }}
                      />

                      <div
                        className={`relative z-10 flex flex-col md:flex-row items-center gap-8 lg:gap-14 ${
                          isReversed ? 'md:flex-row-reverse' : ''
                        }`}
                      >
                        {/* Service Illustration */}
                        <div className="w-full md:w-[240px] lg:w-[320px] xl:w-[350px] shrink-0 flex items-center justify-center">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={service.illustration}
                            alt={service.title}
                            width={350}
                            height={320}
                            className="w-[190px] sm:w-[230px] md:w-full max-w-[330px] h-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                        </div>

                        {/* Service Content */}
                        <div className="flex-1 min-w-0 text-center md:text-left">
                          <h2 className="type-sub-title text-[#F0EFFF] mb-4 group-hover:text-white transition-colors">
                            {service.title}
                          </h2>

                          <p className="type-body text-[#A8A6B8] mb-7 max-w-3xl mx-auto md:mx-0">
                            {service.shortDescription}
                          </p>

                          {/* Highlighted Deliverable Pills */}
                          <div className="flex flex-wrap gap-2.5 sm:gap-3 justify-center md:justify-start mb-8">
                            {service.deliverables.map((item) => (
                              <ServicePill
                                key={item}
                                label={item}
                                accent={service.accent}
                              />
                            ))}
                          </div>

                          {/* View Details Affordance */}
                          <div className="inline-flex items-center gap-2 font-heading font-semibold text-[15px] text-[#8AAFF0] group-hover:text-white transition-colors">
                            <span>Explore {service.title}</span>
                            <span
                              aria-hidden="true"
                              className="inline-block transition-transform duration-300 group-hover:translate-x-1.5"
                            >
                              →
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>

        {/* See Our Work Showcase */}
        <SeeOurWorks
          items={portfolioItems}
          heading="See Our Work."
          eyebrow="Selected projects"
          variant="single"
          bgSurface="base"
        />

        {/* Homepage Contact / Availability Section */}
        <Availability />
      </main>
      <Footer />
    </>
  )
}
