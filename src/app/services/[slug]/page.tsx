import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CTAButton from '@/components/shared/CTAButton'
import ServicePill from '@/components/services/ServicePill'
import SeeOurWorks from '@/components/services/SeeOurWorks'
import ToolsWeUse from '@/components/services/ToolsWeUse'
import ServiceFaqSection from '@/components/services/ServiceFaqSection'
import { getPortfolioItems } from '@/lib/db'
import {
  getAllServiceSlugs,
  getOtherServices,
  getServiceBySlug,
  NEED_HELP_CTA,
} from '@/lib/services-data'

export const revalidate = 60

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    return { title: 'Service Not Found' }
  }

  return {
    title: service.seoTitle,
    description: service.seoDescription,
  }
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    notFound()
  }

  const portfolioItems = await getPortfolioItems({ publishedOnly: true })
  const otherServices = getOtherServices(service.slug)

  return (
    <>
      <Header />
      <main className="bg-[#1a191c]">
        {/* Hero */}
        <section
          className="relative overflow-hidden bg-[#1a191c]"
          style={{
            paddingTop: 'clamp(7rem, 12vw, 10rem)',
            paddingBottom: 'clamp(3.5rem, 7vw, 6rem)',
          }}
        >
          {/* Ambient Brand Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-20 w-[480px] h-[480px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(232,35,26,0.16) 0%, transparent 70%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 -right-20 w-[520px] h-[520px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(26,86,200,0.18) 0%, transparent 70%)',
            }}
          />

          <div className="container-site relative">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-[13px] sm:text-[14px] font-medium text-[#A8A6B8] mb-8"
            >
              <Link href="/" className="hover:text-[#F0EFFF] transition-colors">
                Home
              </Link>
              <span aria-hidden="true" className="text-[#6A6878]">
                &gt;
              </span>
              <Link
                href="/services"
                className="hover:text-[#F0EFFF] transition-colors"
              >
                Services
              </Link>
              <span aria-hidden="true" className="text-[#6A6878]">
                &gt;
              </span>
              <span className="text-[#F0EFFF]">{service.title}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Text Content */}
              <div className="lg:col-span-7 order-2 lg:order-1 text-center lg:text-left">
                <h1 className="type-hero text-[#F0EFFF] mb-6">
                  {service.title}
                </h1>

                <div className="space-y-4 mb-9 max-w-2xl mx-auto lg:mx-0">
                  {service.detailParagraphs.map((paragraph, idx) => (
                    <p key={idx} className="type-body text-[#A8A6B8]">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Deliverable Pills */}
                <div className="flex flex-wrap gap-2.5 sm:gap-3 justify-center lg:justify-start mb-10">
                  {service.deliverables.map((item) => (
                    <ServicePill
                      key={item}
                      label={item}
                      accent={service.accent}
                    />
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <CTAButton href="/contact" size="md">
                    Get a Quote →
                  </CTAButton>
                  <CTAButton href="/services" variant="secondary" size="md">
                    ← All Services
                  </CTAButton>
                </div>
              </div>

              {/* Service Illustration */}
              <div className="lg:col-span-5 order-1 lg:order-2 flex items-center justify-center">
                <div className="relative flex items-center justify-center p-4 sm:p-6">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full blur-3xl opacity-25"
                    style={{
                      background:
                        service.accent === 'blue'
                          ? 'radial-gradient(circle, #1A56C8, transparent 70%)'
                          : 'radial-gradient(circle, #E8231A, transparent 70%)',
                    }}
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.illustration}
                    alt={`${service.title} illustration`}
                    width={437}
                    height={380}
                    className="relative w-[220px] sm:w-[290px] lg:w-[390px] xl:w-[420px] max-w-full h-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* See Our Works — Single-Line Marquee */}
        <SeeOurWorks
          items={portfolioItems}
          heading="See Our Works"
          eyebrow="Featured portfolio"
          variant="single"
          bgSurface="surface"
        />

        {/* Tools We Use */}
        <ToolsWeUse tools={service.tools} />

        {/* FAQ Section (Avista-inspired rounded card accordion in BrightAnts colors) */}
        <ServiceFaqSection items={service.faqs} serviceTitle={service.title} />

        {/* Need Some Help? CTA */}
        <section className="section bg-[#1a191c] border-t border-white/[0.06]">
          <div className="container-site">
            <div
              className="relative overflow-hidden rounded-2xl border border-white/[0.08] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 text-center shadow-[0_16px_48px_rgba(0,0,0,0.35)]"
              style={{
                background:
                  'linear-gradient(135deg, rgba(26,86,200,0.1) 0%, rgba(32,31,35,0.95) 48%, rgba(232,35,26,0.1) 100%)',
              }}
            >
              <div className="max-w-3xl mx-auto relative z-10">
                <span
                  className="type-label mb-3 block"
                  style={{ color: '#A8A6B8' }}
                >
                  Let&apos;s collaborate
                </span>
                <h2 className="type-section-title text-[#F0EFFF] mb-6">
                  {NEED_HELP_CTA.heading}
                </h2>
                <div className="space-y-4 mb-9">
                  {NEED_HELP_CTA.paragraphs.map((paragraph, idx) => (
                    <p key={idx} className="type-body text-[#A8A6B8]">
                      {paragraph}
                    </p>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <CTAButton href={NEED_HELP_CTA.ctaHref} size="lg">
                    {NEED_HELP_CTA.ctaLabel}
                  </CTAButton>
                  <CTAButton href="/work" variant="secondary" size="lg">
                    View Our Work
                  </CTAButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Explore Other Services */}
        <section className="section-sm bg-[#201f23] border-t border-white/[0.06]">
          <div className="container-site">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span
                  className="type-label mb-2 block"
                  style={{ color: '#A8A6B8' }}
                >
                  Keep exploring
                </span>
                <h2 className="type-sub-title text-[#F0EFFF]">
                  Other Services
                </h2>
              </div>
              <Link
                href="/services"
                className="link-line text-[14px] sm:text-[15px] font-medium text-[#8AAFF0] hover:text-white transition-colors"
              >
                View all services →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {otherServices.map((other) => {
                const otherAccentHex =
                  other.accent === 'blue' ? '#1A56C8' : '#E8231A'

                return (
                  <Link
                    key={other.slug}
                    href={`/services/${other.slug}`}
                    className="group relative rounded-xl bg-[#1a191c] hover:bg-[#191b24] border border-white/[0.07] p-5 flex flex-col justify-between gap-5 overflow-hidden transition-colors duration-300 hover:shadow-[0_16px_40px_rgba(0,0,0,0.35)]"
                  >
                    {/* Left & Right borders — fade top to bottom */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
                      style={{
                        background: `linear-gradient(180deg, ${otherAccentHex} 0%, transparent 100%)`,
                      }}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 bottom-0 right-0 w-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
                      style={{
                        background: `linear-gradient(180deg, ${otherAccentHex} 0%, transparent 100%)`,
                      }}
                    />
                    {/* Top & Bottom borders — fade left to right */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
                      style={{
                        background: `linear-gradient(90deg, ${otherAccentHex} 0%, transparent 100%)`,
                      }}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
                      style={{
                        background: `linear-gradient(90deg, ${otherAccentHex} 0%, transparent 100%)`,
                      }}
                    />

                    <div className="relative z-10">
                      <div className="mb-4">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={other.illustration}
                          alt={other.title}
                          width={56}
                          height={56}
                          className="w-12 h-12 object-contain"
                        />
                      </div>
                      <h3 className="font-heading font-bold text-[18px] text-[#F0EFFF] group-hover:text-white mb-2">
                        {other.title}
                      </h3>
                      <p className="text-[13px] leading-relaxed text-[#A8A6B8] line-clamp-2">
                        {other.shortDescription}
                      </p>
                    </div>

                    <span className="relative z-10 inline-flex items-center gap-1.5 text-[13px] font-heading font-semibold text-[#8AAFF0] group-hover:text-white transition-colors">
                      Learn more
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
