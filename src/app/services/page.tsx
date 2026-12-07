import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CTAButton from '@/components/shared/CTAButton'

export const metadata: Metadata = {
  title: 'Services',
  description: 'BrightAnts offers web & UI design, Shopify development, CRO test design, WordPress development, design systems, and ongoing retainers for agencies.',
}

const services = [
  {
    n: '01',
    name: 'Web & UI Design',
    accent: '#1A56C8',
    description:
      'From landing pages to full marketing sites — responsive, fast, and conversion-focused. We design in Figma and hand off pixel-perfect to your dev team or build it ourselves. Every layout is optimised for real user behaviour, not just aesthetics. We bring expert-level thinking to every screen.',
    tags: ['Figma', 'Responsive', 'Prototyping', 'Handoff'],
  },
  {
    n: '02',
    name: 'Shopify Development',
    accent: '#E8231A',
    description:
      "Custom Shopify themes, headless builds, app integrations, and performance optimisation. Our expert Shopify developers have worked on 8–9 figure brands and know the platform inside out. We write clean Liquid, build scalable architectures, and keep your store fast. Shopify Plus experience included.",
    tags: ['Liquid', 'Headless', 'Shopify Plus', 'Performance'],
  },
  {
    n: '03',
    name: 'CRO Test Design',
    accent: '#1A56C8',
    description:
      'Hypothesis-driven test design that moves the needle. We design control and variant, document the hypothesis, and set your team up for statistically significant results. We work alongside your analytics stack and flag what to measure. Post-test iteration designs are included as standard.',
    tags: ['A/B Testing', 'Conversion', 'Analytics', 'Variants'],
  },
  {
    n: '04',
    name: 'WordPress Development',
    accent: '#E8231A',
    description:
      'Bespoke WordPress builds using ACF, custom post types, and clean, maintainable code. From simple marketing sites to complex editorial platforms, we build with the editor experience in mind. Our code is documented, well-structured, and easy to hand back to your team. WooCommerce development available.',
    tags: ['ACF', 'Custom Themes', 'WooCommerce', 'Gutenberg'],
  },
  {
    n: '05',
    name: 'Design Systems',
    accent: '#1A56C8',
    description:
      'Scalable Figma design systems with component libraries, token architecture, and developer documentation that teams actually adopt and use. We audit existing UI patterns, consolidate duplication, and build a foundation that accelerates future work. We deliver systems built for longevity, not just the launch sprint.',
    tags: ['Figma', 'Tokens', 'Documentation', 'Components'],
  },
  {
    n: '06',
    name: 'Ongoing Retainers',
    accent: '#E8231A',
    description:
      'Retainer-based embedded support for agencies that need a reliable, always-on design and development partner. We join your Slack, use your tools, and show up like a team member. Weekly capacity planning keeps everything predictable. No more last-minute scrambles — just consistent, expert-level output.',
    tags: ['Retainer', 'Embedded', 'Slack', 'Priority SLA'],
  },
]

const process = [
  {
    step: '01',
    title: 'Brief',
    description: 'You send us the brief — via email, Notion, Slack, or a quick call. We ask the right questions upfront so nothing is wasted later.',
  },
  {
    step: '02',
    title: 'Scope',
    description: 'We confirm scope, timeline, and format instantly. No back-and-forth chains. One clear document, ready to kick off.',
  },
  {
    step: '03',
    title: 'Deliver',
    description: 'Work lands in your inbox or shared workspace on time, presentation-ready. Revisions handled fast — usually same day.',
  },
]

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main style={{ backgroundColor: '#1a191c' }}>

        {/* Hero */}
        <section className="section" style={{ backgroundColor: '#1a191c', position: 'relative', overflow: 'hidden', paddingTop: 'clamp(6.5rem, 11vw, 10rem)' }}>
          {/* Glows */}
          <div style={{
            position: 'absolute', top: '-10%', right: '-5%',
            width: '500px', height: '500px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(26,86,200,0.18) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute', bottom: '-10%', left: '-5%',
            width: '400px', height: '400px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(232,35,26,0.15) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          <div className="container-site" style={{ position: 'relative' }}>
            <div className="max-w-3xl">
              <span className="type-label mb-6 block" style={{ color: '#A8A6B8' }}>What we offer</span>
              <h1
                className="font-heading font-bold mb-8"
                style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 1.0, letterSpacing: '-0.025em', color: '#F0EFFF' }}
              >
                <span style={{
                  background: 'linear-gradient(90deg, #1A56C8, #E8231A)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>Full-service</span>{' '}design
                <br />& development.
              </h1>
              <p style={{ color: '#A8A6B8', fontSize: '1.125rem', lineHeight: 1.7 }} className="max-w-2xl">
                Expert designers and developers across every discipline your agency needs.
              </p>
            </div>
          </div>
        </section>

        {/* Services detail */}
        <section className="section" style={{ backgroundColor: '#201f23' }}>
          <div className="container-site">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {services.map((svc) => (
                <div
                  key={svc.n}
                  className="group relative"
                  style={{
                    backgroundColor: '#252329',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '12px',
                    padding: 'clamp(1.5rem, 3vw, 2rem)',
                    overflow: 'hidden',
                    transition: 'border-color 0.3s ease',
                  }}
                >
                  {/* Left border accent on hover */}
                  <div style={{
                    position: 'absolute',
                    top: 0, left: 0,
                    width: '3px',
                    height: '100%',
                    background: `linear-gradient(180deg, ${svc.accent}, transparent)`,
                    opacity: 0,
                    transition: 'opacity 0.3s ease',
                  }} className="group-hover:opacity-100" />

                  <div className="flex items-start gap-4 mb-4">
                    <span
                      className="font-heading font-bold text-sm flex-shrink-0 mt-1"
                      style={{ color: svc.accent, fontVariantNumeric: 'tabular-nums' }}
                    >
                      {svc.n}
                    </span>
                    <h2
                      className="font-heading font-bold"
                      style={{ fontSize: 'clamp(1.25rem, 2vw, 1.625rem)', lineHeight: 1.2, letterSpacing: '-0.02em', color: '#F0EFFF' }}
                    >
                      {svc.name}
                    </h2>
                  </div>

                  <p style={{ color: '#A8A6B8', fontSize: '0.9375rem', lineHeight: 1.7 }} className="mb-5 sm:pl-8">
                    {svc.description}
                  </p>

                  <div className="flex flex-wrap gap-2 sm:pl-8">
                    {svc.tags.map(tag => (
                      <span
                        key={tag}
                        style={{
                          fontSize: '0.6875rem',
                          fontWeight: 500,
                          padding: '0.25rem 0.625rem',
                          borderRadius: '4px',
                          border: '1px solid rgba(255,255,255,0.07)',
                          color: '#6A6878',
                          letterSpacing: '0.05em',
                          textTransform: 'uppercase',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="section" style={{ backgroundColor: '#1a191c' }}>
          <div className="container-site">
            <div className="mb-14">
              <span className="type-label mb-4 block" style={{ color: '#A8A6B8' }}>Our process</span>
              <h2
                className="font-heading font-bold"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)', lineHeight: 1.1, letterSpacing: '-0.025em', color: '#F0EFFF' }}
              >
                How we work with agencies
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {process.map((step, i) => (
                <div key={step.step} style={{ position: 'relative' }}>
                  {/* Connector line (not last) */}
                  {i < process.length - 1 && (
                    <div
                      className="hidden md:block"
                      style={{
                        position: 'absolute',
                        top: '1.25rem',
                        right: '-1rem',
                        width: '2rem',
                        height: '1px',
                        background: 'linear-gradient(90deg, rgba(255,255,255,0.1), transparent)',
                      }}
                    />
                  )}
                  <div
                    style={{
                      backgroundColor: '#252329',
                      border: '1px solid rgba(255,255,255,0.07)',
                      borderRadius: '12px',
                      padding: '2rem',
                    }}
                  >
                    <div
                      className="font-heading font-bold mb-4"
                      style={{
                        fontSize: '0.75rem',
                        letterSpacing: '0.1em',
                        background: i % 2 === 0
                          ? 'linear-gradient(90deg, #1A56C8, #4A7DE8)'
                          : 'linear-gradient(90deg, #E8231A, #F04840)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {step.step}
                    </div>
                    <h3
                      className="font-heading font-semibold mb-3"
                      style={{ fontSize: '1.25rem', color: '#F0EFFF', letterSpacing: '-0.01em' }}
                    >
                      {step.title}
                    </h3>
                    <p style={{ color: '#A8A6B8', fontSize: '0.9375rem', lineHeight: 1.7 }}>
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section" style={{ backgroundColor: '#201f23' }}>
          <div className="container-site">
            <div
              style={{
                borderRadius: '16px',
                border: '1px solid rgba(255,255,255,0.07)',
                padding: 'clamp(2.5rem, 5vw, 4rem)',
                background: 'linear-gradient(135deg, rgba(26,86,200,0.08) 0%, rgba(232,35,26,0.08) 100%)',
                display: 'flex',
                flexDirection: 'column',
                gap: '2rem',
                alignItems: 'flex-start',
              }}
              className="md:flex-row md:items-center md:justify-between"
            >
              <div>
                <h2
                  className="font-heading font-bold mb-3"
                  style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', lineHeight: 1.1, letterSpacing: '-0.025em', color: '#F0EFFF' }}
                >
                  Ready to start your next project?
                </h2>
                <p style={{ color: '#A8A6B8', fontSize: '1rem' }}>
                  Tell us what you need. We&apos;ll get back to you instantly.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 flex-shrink-0">
                <CTAButton href="/contact">Start a project →</CTAButton>
                <CTAButton href="/work" variant="secondary">View our work →</CTAButton>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
