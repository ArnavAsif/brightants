import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CTAButton from '@/components/shared/CTAButton'
import { getPageContents } from '@/lib/db'
import { parseServicesContent } from '@/lib/services-content'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Services',
  description: 'BrightAnts offers web & UI design, Shopify development, CRO test design, WordPress development, design systems, and ongoing retainers for agencies.',
}

export default async function ServicesPage() {
  const rows = await getPageContents('services')
  const content = parseServicesContent(rows)

  return (
    <>
      <Header />
      <main style={{ backgroundColor: '#1a191c' }}>

        {/* Hero */}
        <section
          style={{
            backgroundColor: '#1a191c',
            position: 'relative',
            overflow: 'hidden',
            paddingTop: 'clamp(6.5rem, 11vw, 9.5rem)',
            paddingBottom: 'clamp(2.5rem, 4vw, 3.75rem)',
          }}
        >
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
              <span className="type-label mb-5 block" style={{ color: '#A8A6B8' }}>
                {content.hero.label}
              </span>
              <h1 className="type-hero mb-6" style={{ color: '#F0EFFF' }}>
                <span style={{
                  background: 'linear-gradient(90deg, #1A56C8, #E8231A)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>{content.hero.headlineHighlight}</span>
                {content.hero.headlineLine1Rest ? ` ${content.hero.headlineLine1Rest}` : ''}
                {content.hero.headlineLine2 && (
                  <>
                    <br />
                    {content.hero.headlineLine2}
                  </>
                )}
              </h1>
              <p style={{ color: '#A8A6B8' }} className="type-lead max-w-2xl">
                {content.hero.subline}
              </p>
            </div>
          </div>
        </section>

        {/* Services detail */}
        <section
          style={{
            backgroundColor: '#201f23',
            paddingTop: 'clamp(2.5rem, 4vw, 4rem)',
            paddingBottom: 'clamp(3.5rem, 7vw, 6.5rem)',
          }}
        >
          <div className="container-site">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {content.services.map((svc) => (
                <div
                  key={`${svc.n}-${svc.name}`}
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
                    <h2 className="type-card-title" style={{ color: '#F0EFFF' }}>
                      {svc.name}
                    </h2>
                  </div>

                  {svc.description && (
                    <p style={{ color: '#A8A6B8' }} className="type-body mb-5 sm:pl-8">
                      {svc.description}
                    </p>
                  )}

                  {svc.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 sm:pl-8">
                      {svc.tags.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            fontSize: '12px',
                            fontWeight: 500,
                            padding: '0.3rem 0.7rem',
                            borderRadius: '6px',
                            border: '1px solid rgba(255,255,255,0.09)',
                            color: '#9A98AA',
                            letterSpacing: '0.04em',
                            textTransform: 'uppercase',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="section" style={{ backgroundColor: '#1a191c' }}>
          <div className="container-site">
            <div className="mb-14">
              <span className="type-label mb-4 block" style={{ color: '#A8A6B8' }}>
                {content.process.label}
              </span>
              <h2 className="type-section-title" style={{ color: '#F0EFFF' }}>
                {content.process.heading}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {content.process.steps.map((step, i) => (
                <div key={step.step} style={{ position: 'relative' }}>
                  {/* Connector line (not last) */}
                  {i < content.process.steps.length - 1 && (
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
                    <h3 className="type-card-title mb-3" style={{ color: '#F0EFFF' }}>
                      {step.title}
                    </h3>
                    <p style={{ color: '#A8A6B8' }} className="type-body">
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
                <h2 className="type-sub-title mb-3" style={{ color: '#F0EFFF' }}>
                  {content.cta.heading}
                </h2>
                <p style={{ color: '#A8A6B8' }} className="type-body">
                  {content.cta.subheading}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 flex-shrink-0">
                <CTAButton href={content.cta.primaryHref}>{content.cta.primaryText}</CTAButton>
                {content.cta.secondaryText && (
                  <CTAButton href={content.cta.secondaryHref} variant="secondary">
                    {content.cta.secondaryText}
                  </CTAButton>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
