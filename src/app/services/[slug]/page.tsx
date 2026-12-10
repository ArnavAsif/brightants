import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CTAButton from '@/components/shared/CTAButton'
import ServicePillsList from '@/components/services/ServicePillsList'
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
import { isAllowedCmsPage, type AllowedCmsPage } from '@/lib/admin-api'
import { getCmsPageState } from '@/lib/cms-content'
import { cmsField, cmsSection } from '@/lib/cms-attrs'
import { parsePillsList } from '@/lib/cms-structured'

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

  const candidatePageId = `service-${service.slug}`
  const pageId: AllowedCmsPage = isAllowedCmsPage(candidatePageId)
    ? candidatePageId
    : 'services'

  const [portfolioItems, cmsState] = await Promise.all([
    getPortfolioItems({ publishedOnly: true }),
    getCmsPageState(pageId),
  ])

  const v = cmsState.values
  const otherServices = getOtherServices(service.slug)

  const heroTitle = v['hero.title'] || service.title
  const heroPara1 = v['hero.paragraph1'] ?? service.detailParagraphs[0] ?? ''
  const heroPara2 = v['hero.paragraph2'] ?? service.detailParagraphs[1] ?? ''
  const heroIllustration = v['hero.illustration'] || service.illustration
  const heroPills = parsePillsList(v['hero.pills'], service.deliverables)
  const heroCtaPrimary = v['hero.cta_primary'] || 'Get a Quote →'
  const heroCtaSecondary = v['hero.cta_secondary'] || '← All Services'

  const renderSection = (sectionId: string) => {
    switch (sectionId) {
      case 'hero':
        return (
          <section
            key="hero"
            {...cmsSection(pageId, 'hero', 'Service Hero')}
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
                <span className="text-[#F0EFFF]">{heroTitle}</span>
              </nav>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
                {/* Text Content */}
                <div className="lg:col-span-7 order-2 lg:order-1 text-center lg:text-left">
                  <h1
                    className="type-hero text-[#F0EFFF] mb-6"
                    {...cmsField(pageId, 'hero', 'title', 'text', 'Service Title')}
                  >
                    {heroTitle}
                  </h1>

                  <div className="space-y-4 mb-9 max-w-2xl mx-auto lg:mx-0">
                    {heroPara1 && (
                      <p
                        className="type-body text-[#A8A6B8]"
                        {...cmsField(pageId, 'hero', 'paragraph1', 'textarea', 'Paragraph 1')}
                      >
                        {heroPara1}
                      </p>
                    )}
                    {heroPara2 && (
                      <p
                        className="type-body text-[#A8A6B8]"
                        {...cmsField(pageId, 'hero', 'paragraph2', 'textarea', 'Paragraph 2')}
                      >
                        {heroPara2}
                      </p>
                    )}
                  </div>

                  {/* Deliverable Pills */}
                  <ServicePillsList
                    pageId={pageId}
                    sectionId="hero"
                    fieldKey="pills"
                    label="Deliverable Pills"
                    initialPills={heroPills}
                    accent={service.accent}
                    className="flex flex-wrap gap-2.5 sm:gap-3 justify-center lg:justify-start mb-10"
                  />

                  {/* Actions */}
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                    <CTAButton href="/contact" size="md">
                      <span {...cmsField(pageId, 'hero', 'cta_primary', 'text', 'Primary Button Label')}>
                        {heroCtaPrimary}
                      </span>
                    </CTAButton>
                    <CTAButton href="/services" variant="secondary" size="md">
                      <span {...cmsField(pageId, 'hero', 'cta_secondary', 'text', 'Back Button Label')}>
                        {heroCtaSecondary}
                      </span>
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
                      src={heroIllustration}
                      alt={`${heroTitle} illustration`}
                      width={437}
                      height={380}
                      className="relative w-[220px] sm:w-[290px] lg:w-[390px] xl:w-[420px] max-w-full h-auto object-contain"
                      {...cmsField(pageId, 'hero', 'illustration', 'image', 'Service Illustration')}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        )

      case 'see_our_works':
        return (
          <SeeOurWorks
            key="see_our_works"
            items={portfolioItems}
            heading={v['see_our_works.heading'] || 'See Our Works'}
            eyebrow={v['see_our_works.eyebrow'] || 'Featured portfolio'}
            ctaText={v['see_our_works.cta_text'] || 'View all work →'}
            variant="single"
            bgSurface="surface"
            cmsPageId={pageId}
          />
        )

      case 'tools':
        return (
          <ToolsWeUse
            key="tools"
            tools={service.tools}
            cmsPageId={pageId}
            cms={v}
          />
        )

      case 'faq':
        return (
          <ServiceFaqSection
            key="faq"
            items={service.faqs}
            serviceTitle={heroTitle}
            cmsPageId={pageId}
            cms={v}
          />
        )

      case 'need_help':
        return (
          <section
            key="need_help"
            {...cmsSection(pageId, 'need_help', 'Need Some Help CTA')}
            className="section bg-[#1a191c] border-t border-white/[0.06]"
          >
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
                    {...cmsField(pageId, 'need_help', 'eyebrow', 'text', 'Eyebrow')}
                  >
                    {v['need_help.eyebrow'] || "Let's collaborate"}
                  </span>
                  <h2
                    className="type-section-title text-[#F0EFFF] mb-6"
                    {...cmsField(pageId, 'need_help', 'heading', 'text', 'Heading')}
                  >
                    {v['need_help.heading'] || NEED_HELP_CTA.heading}
                  </h2>
                  <div className="space-y-4 mb-9">
                    <p
                      className="type-body text-[#A8A6B8]"
                      {...cmsField(pageId, 'need_help', 'paragraph1', 'textarea', 'Paragraph 1')}
                    >
                      {v['need_help.paragraph1'] || NEED_HELP_CTA.paragraphs[0]}
                    </p>
                    <p
                      className="type-body text-[#A8A6B8]"
                      {...cmsField(pageId, 'need_help', 'paragraph2', 'textarea', 'Paragraph 2')}
                    >
                      {v['need_help.paragraph2'] || NEED_HELP_CTA.paragraphs[1]}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-4">
                    <CTAButton href={NEED_HELP_CTA.ctaHref} size="lg">
                      <span {...cmsField(pageId, 'need_help', 'cta_primary', 'text', 'Primary Button')}>
                        {v['need_help.cta_primary'] || NEED_HELP_CTA.ctaLabel}
                      </span>
                    </CTAButton>
                    <CTAButton href="/work" variant="secondary" size="lg">
                      <span {...cmsField(pageId, 'need_help', 'cta_secondary', 'text', 'Secondary Button')}>
                        {v['need_help.cta_secondary'] || 'View Our Work'}
                      </span>
                    </CTAButton>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )

      case 'other_services':
        return (
          <section
            key="other_services"
            {...cmsSection(pageId, 'other_services', 'Other Services')}
            className="section-sm bg-[#201f23] border-t border-white/[0.06]"
          >
            <div className="container-site">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span
                    className="type-label mb-2 block"
                    style={{ color: '#A8A6B8' }}
                    {...cmsField(pageId, 'other_services', 'eyebrow', 'text', 'Eyebrow')}
                  >
                    {v['other_services.eyebrow'] || 'Keep exploring'}
                  </span>
                  <h2
                    className="type-sub-title text-[#F0EFFF]"
                    {...cmsField(pageId, 'other_services', 'heading', 'text', 'Heading')}
                  >
                    {v['other_services.heading'] || 'Other Services'}
                  </h2>
                </div>
                <Link
                  href="/services"
                  className="link-line text-[14px] sm:text-[15px] font-medium text-[#8AAFF0] hover:text-white transition-colors"
                  {...cmsField(pageId, 'other_services', 'cta_text', 'text', 'Link Label')}
                >
                  {v['other_services.cta_text'] || 'View all services →'}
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
        )

      default:
        return null
    }
  }

  return (
    <>
      <Header />
      <main className="bg-[#1a191c]">
        {cmsState.visibleSectionIds.map((id) => renderSection(id))}
      </main>
      <Footer />
    </>
  )
}
