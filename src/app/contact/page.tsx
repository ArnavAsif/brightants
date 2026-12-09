import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ContactForm from '@/components/shared/ContactForm'
import CTAButton from '@/components/shared/CTAButton'
import { getCmsPageState } from '@/lib/cms-content'
import { cmsField, cmsSection } from '@/lib/cms-attrs'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Contact',
  description: "Get in touch with BrightAnts. Tell us about your project and we'll respond instantly.",
}

const defaultFaqs = [
  {
    q: 'How fast do you turn work around?',
    a: "Our standard turnaround is 24 hours for most design tasks. For larger projects, we agree timelines upfront. We've never missed a committed deadline.",
  },
  {
    q: 'Do you work under NDA?',
    a: "Absolutely. We're happy to sign NDAs and work under complete confidentiality. White-label delivery is our default, not an add-on.",
  },
  {
    q: 'What does your pricing look like?',
    a: 'We offer project-based pricing and monthly retainers. Rates are competitive with mid-market agencies — significantly below top-tier London or NYC studios with the same quality output.',
  },
  {
    q: 'Can you work in our tools?',
    a: 'Yes. We work in Figma, Sketch, Adobe XD, Shopify, WordPress, and most project management tools. Just tell us what you use.',
  },
  {
    q: 'Do you take on small projects?',
    a: "We're flexible. Whether it's a single landing page or an ongoing monthly retainer, we'll find a model that works for both of us.",
  },
]

export default async function ContactPage() {
  const cmsState = await getCmsPageState('contact')
  const v = cmsState.values

  const contactEmail = v['contact_main.email'] || 'hello@brightants.com'
  const faqs = defaultFaqs.map((faq, idx) => {
    const n = idx + 1
    return {
      n,
      q: v[`contact_main.faq${n}_q`] || faq.q,
      a: v[`contact_main.faq${n}_a`] || faq.a,
    }
  })

  const renderSection = (sectionId: string) => {
    switch (sectionId) {
      case 'hero':
        return (
          <section
            key="hero"
            {...cmsSection('contact', 'hero', 'Contact Hero')}
            style={{
              backgroundColor: '#1a191c',
              position: 'relative',
              overflow: 'hidden',
              paddingTop: 'clamp(7rem, 12vw, 10rem)',
              paddingBottom: 'clamp(3rem, 6vw, 5rem)',
            }}
          >
            <div style={{
              position: 'absolute', top: '-10%', right: '-5%',
              width: '500px', height: '500px', borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(26,86,200,0.16) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />
            <div style={{
              position: 'absolute', bottom: '-10%', left: '-5%',
              width: '400px', height: '400px', borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(232,35,26,0.12) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />

            <div className="container-site" style={{ position: 'relative' }}>
              <div className="max-w-3xl mx-auto text-center">
                <span
                  className="type-label mb-5 block"
                  style={{ color: '#A8A6B8' }}
                  {...cmsField('contact', 'hero', 'eyebrow', 'text', 'Eyebrow')}
                >
                  {v['hero.eyebrow'] || 'Get in touch'}
                </span>
                <h1 className="type-hero mb-6" style={{ color: '#F0EFFF' }}>
                  <span {...cmsField('contact', 'hero', 'headline_line1', 'text', 'Headline — Line 1')}>
                    {v['hero.headline_line1'] || "Let's build something"}
                  </span>
                  <br />
                  <span
                    style={{
                      background: 'linear-gradient(90deg, #1A56C8, #E8231A)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                    {...cmsField('contact', 'hero', 'headline_line2', 'text', 'Headline — Line 2')}
                  >
                    {v['hero.headline_line2'] || 'great together.'}
                  </span>
                </h1>
                <p
                  className="type-lead max-w-2xl mx-auto"
                  style={{ color: '#A8A6B8' }}
                  {...cmsField('contact', 'hero', 'lead', 'textarea', 'Lead Paragraph')}
                >
                  {v['hero.lead'] ||
                    "Fill in the form and we'll get back to you instantly. No sales call required — just tell us what you need."}
                </p>
              </div>
            </div>
          </section>
        )

      case 'contact_main':
        return (
          <section
            key="contact_main"
            {...cmsSection('contact', 'contact_main', 'Contact Details & Form')}
            style={{
              backgroundColor: '#201f23',
              paddingTop: 'clamp(2.5rem, 4vw, 4rem)',
              paddingBottom: 'clamp(3.5rem, 7vw, 6.5rem)',
            }}
          >
            <div className="container-site">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

                {/* Left: info */}
                <div className="lg:col-span-4">
                  <div className="space-y-8 lg:sticky lg:top-28">

                    {/* Email */}
                    <div>
                      <p className="type-label mb-3" style={{ color: '#6A6878' }}>Email</p>
                      <a
                        href={`mailto:${contactEmail}`}
                        className="hover:opacity-80 transition-opacity duration-200"
                        style={{ color: '#4A7DE8', fontWeight: 500, fontSize: '1rem', textDecoration: 'none' }}
                        {...cmsField('contact', 'contact_main', 'email', 'text', 'Contact Email')}
                      >
                        {contactEmail}
                      </a>
                    </div>

                    {/* Response time */}
                    <div>
                      <p className="type-label mb-3" style={{ color: '#6A6878' }}>Response time</p>
                      <p style={{ color: '#F0EFFF', display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                        <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60" style={{ backgroundColor: '#4A7DE8' }} />
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5" style={{ backgroundColor: '#4A7DE8' }} />
                        </span>
                        <span {...cmsField('contact', 'contact_main', 'response_time', 'text', 'Response Time Text')}>
                          {v['contact_main.response_time'] || 'instantly'}
                        </span>
                      </p>
                    </div>

                    {/* Availability */}
                    <div
                      style={{
                        borderRadius: '10px',
                        padding: '1.25rem',
                        background: 'linear-gradient(#252329, #252329) padding-box, linear-gradient(135deg, #1A56C8, #E8231A) border-box',
                        border: '1px solid transparent',
                      }}
                    >
                      <p className="type-label mb-2" style={{ color: '#6A6878' }}>Availability</p>
                      <p style={{ color: '#A8A6B8', fontSize: '14px', lineHeight: 1.65 }}>
                        <span {...cmsField('contact', 'contact_main', 'availability_line1', 'text', 'Availability — Line 1')}>
                          {v['contact_main.availability_line1'] || 'Remote-first · Global time zones'}
                        </span>
                        <br />
                        <span {...cmsField('contact', 'contact_main', 'availability_line2', 'text', 'Availability — Line 2')}>
                          {v['contact_main.availability_line2'] || 'Mon–Fri active, weekends available for urgent requests'}
                        </span>
                      </p>
                    </div>

                    {/* FAQ */}
                    <div>
                      <p className="type-label mb-4" style={{ color: '#6A6878' }}>Quick questions</p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                        {faqs.map((faq) => (
                          <details
                            key={faq.n}
                            style={{
                              borderBottom: '1px solid rgba(255,255,255,0.07)',
                              paddingBottom: 0,
                            }}
                          >
                            <summary
                              style={{
                                padding: '0.95rem 0',
                                listStyle: 'none',
                                cursor: 'pointer',
                                color: '#F0EFFF',
                                fontSize: '16px',
                                fontWeight: 500,
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                gap: '0.75rem',
                                fontFamily: 'var(--font-figtree)',
                              }}
                            >
                              <span {...cmsField('contact', 'contact_main', `faq${faq.n}_q`, 'text', `FAQ ${faq.n} — Question`)}>
                                {faq.q}
                              </span>
                              <span style={{ color: '#8E8C9E', fontSize: '18px', flexShrink: 0, transition: 'transform 0.2s' }}>+</span>
                            </summary>
                            <p
                              className="type-body-sm pb-4"
                              style={{ color: '#A8A6B8' }}
                              {...cmsField('contact', 'contact_main', `faq${faq.n}_a`, 'textarea', `FAQ ${faq.n} — Answer`)}
                            >
                              {faq.a}
                            </p>
                          </details>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: form */}
                <div className="lg:col-span-7 lg:col-start-6">
                  <ContactForm variant="dark" />
                </div>
              </div>
            </div>
          </section>
        )

      case 'agency_cta':
        return (
          <section
            key="agency_cta"
            {...cmsSection('contact', 'agency_cta', 'Agency CTA Strip')}
            className="section-sm"
            style={{ backgroundColor: '#1a191c', borderTop: '1px solid rgba(255,255,255,0.07)' }}
          >
            <div className="container-site">
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.5rem',
                  alignItems: 'flex-start',
                }}
                className="md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p
                    className="type-sub-title mb-1.5"
                    style={{ color: '#F0EFFF' }}
                    {...cmsField('contact', 'agency_cta', 'heading', 'text', 'Heading')}
                  >
                    {v['agency_cta.heading'] || 'Working with an agency?'}
                  </p>
                  <p
                    className="type-body"
                    style={{ color: '#A8A6B8' }}
                    {...cmsField('contact', 'agency_cta', 'subtitle', 'textarea', 'Subtitle')}
                  >
                    {v['agency_cta.subtitle'] ||
                      "We specialise in white-label support. Let's talk about how we can plug in."}
                  </p>
                </div>

                <CTAButton href="/contact" className="flex-shrink-0">
                  <span {...cmsField('contact', 'agency_cta', 'button_text', 'text', 'Button Label')}>
                    {v['agency_cta.button_text'] || 'Get in touch →'}
                  </span>
                </CTAButton>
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
      <main style={{ backgroundColor: '#1a191c' }}>
        {cmsState.visibleSectionIds.map((id) => renderSection(id))}
      </main>
      <Footer />
    </>
  )
}
