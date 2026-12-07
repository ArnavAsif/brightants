import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ContactForm from '@/components/shared/ContactForm'
import CTAButton from '@/components/shared/CTAButton'

export const metadata: Metadata = {
  title: 'Contact',
  description: "Get in touch with BrightAnts. Tell us about your project and we'll respond instantly.",
}

const faqs = [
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
    a: "We offer project-based pricing and monthly retainers. Rates are competitive with mid-market agencies — significantly below top-tier London or NYC studios with the same quality output.",
  },
  {
    q: 'Can you work in our tools?',
    a: "Yes. We work in Figma, Sketch, Adobe XD, Shopify, WordPress, and most project management tools. Just tell us what you use.",
  },
  {
    q: 'Do you take on small projects?',
    a: "We're flexible. Whether it's a single landing page or an ongoing monthly retainer, we'll find a model that works for both of us.",
  },
]

export default function ContactPage() {
  return (
    <>
      <Header />
      <main style={{ backgroundColor: '#1a191c' }}>

        {/* Hero */}
        <section className="section" style={{ backgroundColor: '#1a191c', position: 'relative', overflow: 'hidden', paddingTop: 'clamp(6.5rem, 11vw, 10rem)' }}>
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
            <span className="type-label mb-6 block" style={{ color: '#A8A6B8' }}>Get in touch</span>
            <h1
              className="font-heading font-bold mb-8"
              style={{ fontSize: 'clamp(2.75rem, 7vw, 6rem)', lineHeight: 0.95, letterSpacing: '-0.03em', color: '#F0EFFF' }}
            >
              Let&apos;s build something
              <br />
              <span style={{
                background: 'linear-gradient(90deg, #1A56C8, #E8231A)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>great together.</span>
            </h1>
            <p style={{ color: '#A8A6B8', fontSize: '1.125rem', lineHeight: 1.7, maxWidth: '32rem' }}>
              Fill in the form and we&apos;ll get back to you instantly. No sales call required — just tell us what you need.
            </p>
          </div>
        </section>

        {/* Two-col: info + form */}
        <section className="section" style={{ backgroundColor: '#201f23' }}>
          <div className="container-site">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

              {/* Left: info */}
              <div className="lg:col-span-4">
                <div className="space-y-8 lg:sticky lg:top-28">

                  {/* Email */}
                  <div>
                    <p className="type-label mb-3" style={{ color: '#6A6878' }}>Email</p>
                    <a
                      href="mailto:hello@brightants.com"
                      className="hover:opacity-80 transition-opacity duration-200"
                      style={{ color: '#4A7DE8', fontWeight: 500, fontSize: '1rem', textDecoration: 'none' }}
                    >
                      hello@brightants.com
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
                      instantly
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
                    <p style={{ color: '#A8A6B8', fontSize: '0.9rem', lineHeight: 1.65 }}>
                      Remote-first · Global time zones
                      <br />Mon–Fri active, weekends available for urgent requests
                    </p>
                  </div>

                  {/* FAQ */}
                  <div>
                    <p className="type-label mb-4" style={{ color: '#6A6878' }}>Quick questions</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                      {faqs.map((faq, i) => (
                        <details
                          key={i}
                          style={{
                            borderBottom: '1px solid rgba(255,255,255,0.07)',
                            paddingBottom: 0,
                          }}
                        >
                          <summary
                            style={{
                              padding: '0.875rem 0',
                              listStyle: 'none',
                              cursor: 'pointer',
                              color: '#F0EFFF',
                              fontSize: '0.9rem',
                              fontWeight: 500,
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '0.75rem',
                              fontFamily: 'var(--font-figtree)',
                            }}
                          >
                            {faq.q}
                            <span style={{ color: '#6A6878', fontSize: '1.1rem', flexShrink: 0, transition: 'transform 0.2s' }}>+</span>
                          </summary>
                          <p style={{ color: '#A8A6B8', fontSize: '0.875rem', lineHeight: 1.7, paddingBottom: '0.875rem' }}>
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

        {/* Bottom CTA strip */}
        <section className="section-sm" style={{ backgroundColor: '#1a191c', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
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
                  className="font-heading font-semibold"
                  style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)', color: '#F0EFFF', letterSpacing: '-0.015em', marginBottom: '0.375rem' }}
                >
                  Working with an agency?
                </p>
                <p style={{ color: '#A8A6B8', fontSize: '0.9375rem' }}>
                  We specialise in white-label support. Let&apos;s talk about how we can plug in.
                </p>
              </div>

              <CTAButton href="/contact" className="flex-shrink-0">Get in touch →</CTAButton>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
