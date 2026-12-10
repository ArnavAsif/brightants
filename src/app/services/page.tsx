import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import BottomCtaSection from '@/components/shared/BottomCtaSection'
import ServicePillsList from '@/components/services/ServicePillsList'
import SeeOurWorks from '@/components/services/SeeOurWorks'
import { getPortfolioItems } from '@/lib/db'
import { SERVICES_LIST } from '@/lib/services-data'
import { getCmsPageState } from '@/lib/cms-content'
import { cmsField, cmsSection } from '@/lib/cms-attrs'
import { parsePillsList } from '@/lib/cms-structured'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'Explore BrightAnts services — Graphics Design, Digital Media Design, UI and UX, Web Design, and WordPress development tailored to elevate your brand.',
}

export default async function ServicesPage() {
  const [portfolioItems, cmsState] = await Promise.all([
    getPortfolioItems({ publishedOnly: true }),
    getCmsPageState('services'),
  ])

  const v = cmsState.values

  const renderSection = (sectionId: string) => {
    switch (sectionId) {
      case 'hero':
        return (
          <section
            key="hero"
            {...cmsSection('services', 'hero', 'Services Hero')}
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

            <div className="container-site relative">
              <div className="max-w-3xl mx-auto text-center">
                <span
                  className="type-label mb-5 block"
                  style={{ color: '#6a6878' }}
                  {...cmsField('services', 'hero', 'eyebrow', 'text', 'Eyebrow')}
                >
                  {v['hero.eyebrow'] || 'What we offer'}
                </span>

                <h1 className="type-hero text-[#F0EFFF] mb-6">
                  <span {...cmsField('services', 'hero', 'heading_prefix', 'text', 'Heading — Start')}>
                    {v['hero.heading_prefix'] || 'Our'}
                  </span>{' '}
                  <span
                    className="text-grad-br"
                    {...cmsField('services', 'hero', 'heading_accent', 'text', 'Heading — Gradient Word')}
                  >
                    {v['hero.heading_accent'] || 'Services'}
                  </span>
                </h1>
                <p
                  className="type-lead text-[#A8A6B8] max-w-2xl mx-auto"
                  {...cmsField('services', 'hero', 'lead', 'textarea', 'Lead Paragraph')}
                >
                  {v['hero.lead'] ||
                    'Creative design and development solutions crafted to help your brand stand out, connect with your audience, and convert.'}
                </p>
              </div>
            </div>
          </section>
        )

      case 'services_list':
        return (
          <section
            key="services_list"
            {...cmsSection('services', 'services_list', 'Service Cards')}
            className="relative bg-[#201f23] border-t border-white/[0.06]"
            style={{
              paddingTop: 'clamp(3rem, 6vw, 5rem)',
              paddingBottom: 'clamp(4rem, 8vw, 7rem)',
            }}
          >
            <div className="container-site">
              <div className="flex flex-col gap-8 md:gap-10">
                {SERVICES_LIST.map((service, index) => {
                  const n = index + 1
                  const accentHex =
                    service.accent === 'blue' ? '#1A56C8' : '#E8231A'
                  const title = v[`services_list.svc${n}_title`] || service.title
                  const desc =
                    v[`services_list.svc${n}_desc`] || service.shortDescription
                  const illustration =
                    v[`services_list.svc${n}_image`] || service.illustration
                  const deliverables = parsePillsList(
                    v[`services_list.svc${n}_pills`],
                    service.deliverables
                  )

                  return (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group relative block rounded-2xl bg-transparent p-6 sm:p-8 lg:p-12 overflow-hidden transition-all duration-500 hover:bg-[#191b24] hover:shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
                    >
                      {/* Hover-only rounded gradient border — blue: right to bottom-left, red: left to bottom-right */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-2xl p-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"
                        style={{
                          background: `linear-gradient(${
                            service.accent === 'red' ? 'to bottom right' : 'to bottom left'
                          }, ${accentHex} 0%, ${accentHex}66 42%, transparent 92%)`,
                          WebkitMask:
                            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                          WebkitMaskComposite: 'xor',
                          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                          maskComposite: 'exclude',
                        }}
                      />
                      {/* Subtle corner glow on hover */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{
                          background: `radial-gradient(circle, ${accentHex}22 0%, transparent 70%)`,
                        }}
                      />

                      <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 lg:gap-14">
                        {/* Service Illustration */}
                        <div className="shrink-0 flex items-center justify-center">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={illustration}
                            alt={title}
                            width={270}
                            height={247}
                            className="h-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            style={{ width: 'clamp(190px, 34vw, 270px)', height: 'auto' }}
                            {...cmsField('services', 'services_list', `svc${n}_image`, 'image', `Service ${n} — Illustration`)}
                          />
                        </div>

                        {/* Service Content */}
                        <div className="flex-1 min-w-0 text-center md:text-left">
                          <h2
                            className="type-sub-title text-[#F0EFFF] mb-4 group-hover:text-white transition-colors"
                            {...cmsField('services', 'services_list', `svc${n}_title`, 'text', `Service ${n} — Title`)}
                          >
                            {title}
                          </h2>

                          <p
                            className="type-body text-[#A8A6B8] mb-7 max-w-3xl mx-auto md:mx-0"
                            {...cmsField('services', 'services_list', `svc${n}_desc`, 'textarea', `Service ${n} — Description`)}
                          >
                            {desc}
                          </p>

                          {/* Highlighted Deliverable Pills */}
                          <ServicePillsList
                            pageId="services"
                            sectionId="services_list"
                            fieldKey={`svc${n}_pills`}
                            label={`Service ${n} — Deliverable Pills`}
                            initialPills={deliverables}
                            accent={service.accent}
                            className="flex flex-wrap gap-2.5 sm:gap-3 justify-center md:justify-start mb-8"
                          />

                          {/* View Details Affordance */}
                          <div className="inline-flex items-center gap-2 font-heading font-semibold text-[15px] text-[#8AAFF0] group-hover:text-white transition-colors">
                            <span>Explore {title}</span>
                            <span
                              aria-hidden="true"
                              className="inline-block transition-transform duration-300 group-hover:translate-x-1.5"
                            >
                              →
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          </section>
        )

      case 'see_our_works':
        return (
          <SeeOurWorks
            key="see_our_works"
            items={portfolioItems}
            heading={v['see_our_works.heading'] || 'See Our Work.'}
            eyebrow={v['see_our_works.eyebrow'] || 'Selected projects'}
            ctaText={v['see_our_works.cta_text'] || 'View all work →'}
            variant="single"
            bgSurface="base"
            cmsPageId="services"
          />
        )

      case 'cta':
        return (
          <BottomCtaSection
            key="cta"
            seamlessTop
            badge={v['cta.badge'] || "Let's Collaborate"}
            heading={v['cta.heading'] || 'Ready to start your project?'}
            subtitle={
              v['cta.subtitle'] ||
              "Tell us what your team needs — we'll confirm scope and kick off within 24 hours."
            }
            buttonText={v['cta.button_text'] || 'Start a project →'}
            buttonHref="/contact"
            sectionCmsAttrs={cmsSection('services', 'cta', 'Bottom CTA')}
            badgeCmsAttrs={cmsField('services', 'cta', 'badge', 'text', 'Top Badge Label')}
            headingCmsAttrs={cmsField('services', 'cta', 'heading', 'text', 'Heading')}
            subtitleCmsAttrs={cmsField('services', 'cta', 'subtitle', 'textarea', 'Subtitle')}
            buttonCmsAttrs={cmsField('services', 'cta', 'button_text', 'text', 'Button Label')}
          />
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
