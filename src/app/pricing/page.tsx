'use client'

import { useState } from 'react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CTAButton from '@/components/shared/CTAButton'

const plans = [
  {
    name: 'Starter',
    tagline: 'Occasional overflow',
    monthlyPrice: 1000,
    description: 'For agencies testing the waters with white-label support. A reliable extra pair of hands without the overhead.',
    hours: '42 hrs / month',
    color: 'blue' as const,
    popular: false,
    features: [
      { text: '42 design hours per month', included: true },
      { text: '1 active project at a time', included: true },
      { text: '48-hour turnaround', included: true },
      { text: 'Unlimited revisions', included: true },
      { text: 'White-label delivery', included: true },
      { text: 'Email support', included: true },
      { text: 'Shopify / WordPress development', included: false },
      { text: 'Slack integration', included: false },
      { text: 'Priority queue', included: false },
    ],
    cta: 'Get started',
  },
  {
    name: 'Growth',
    tagline: 'Most popular',
    monthlyPrice: 2000,
    description: 'Our most-used plan. Designed for agencies scaling client work with consistent, reliable demand every month.',
    hours: '85 hrs / month',
    color: 'gradient' as const,
    popular: true,
    features: [
      { text: '85 hours per month (design + development)', included: true },
      { text: 'Up to 3 concurrent projects', included: true },
      { text: '24-hour turnaround', included: true },
      { text: 'Unlimited revisions', included: true },
      { text: 'White-label delivery', included: true },
      { text: 'Slack integration', included: true },
      { text: 'Shopify + WordPress development', included: true },
      { text: 'NDA on request', included: true },
      { text: 'Dedicated project manager', included: false },
    ],
    cta: 'Start with Growth',
  },
  {
    name: 'Scale',
    tagline: 'Full team overflow',
    monthlyPrice: 3000,
    description: 'For established agencies that need a committed, always-on design and development partner embedded in their workflow.',
    hours: '168 hrs / month',
    color: 'red' as const,
    popular: false,
    features: [
      { text: '168 hours per month', included: true },
      { text: 'Unlimited concurrent projects', included: true },
      { text: '24-hour + same-day rush available', included: true },
      { text: 'Unlimited revisions', included: true },
      { text: 'White-label delivery', included: true },
      { text: 'Dedicated Slack channel', included: true },
      { text: 'All services included', included: true },
      { text: 'NDA included as standard', included: true },
      { text: 'Dedicated project manager', included: true },
    ],
    cta: 'Talk to us',
  },
]

const projectPricing = [
  { service: 'Landing page design', from: '$600', timeline: '24–48h' },
  { service: 'Full website design (5–10 pages)', from: '$2,400', timeline: '5–7 days' },
  { service: 'Shopify custom theme', from: '$2,800', timeline: '7–14 days' },
  { service: 'WordPress build', from: '$1,800', timeline: '5–10 days' },
  { service: 'Design system / component library', from: '$2,200', timeline: '7–12 days' },
  { service: 'CRO test design (per variant)', from: '$350', timeline: '24h' },
]

const faqs = [
  {
    q: 'Do unused hours roll over?',
    a: 'Hours are scoped per month and don\'t roll over, but we\'re flexible — if you\'re consistently using less than your plan, we\'ll suggest downsizing. If you need more in a given month, top-up hours are available.',
  },
  {
    q: 'Can I switch plans month-to-month?',
    a: 'Yes. Monthly retainers have no minimum term. Upgrade, downgrade, or cancel with 30 days notice. We believe the relationship should be based on results, not contracts.',
  },
  {
    q: 'What\'s included in "all services" on Scale?',
    a: 'Everything: UI/UX design, Shopify development, WordPress builds, CRO test design, design systems work, and ongoing retainer management. Handled by the right person for each task.',
  },
  {
    q: 'Do you work on individual projects without a retainer?',
    a: 'Absolutely. Our project-based pricing below covers one-off briefs. Retainers simply offer better value, faster response times, and guaranteed capacity.',
  },
  {
    q: 'Are there any setup fees?',
    a: 'None. You brief us, we confirm scope and pricing, and work starts. No onboarding fees, no tooling costs, no hidden extras on any invoice.',
  },
]

function CheckIcon({ included }: { included: boolean }) {
  return included ? (
    <span
      className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center font-bold"
      style={{ background: '#ffffff', color: '#1a191c', fontSize: '0.6rem', lineHeight: 1 }}
    >
      ✓
    </span>
  ) : (
    <span
      className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
      style={{ background: 'rgba(255,255,255,0.07)', color: '#3A3848', fontSize: '0.75rem' }}
    >
      –
    </span>
  )
}

export default function PricingPage() {
  const [annual, setAnnual] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const displayPrice = (monthly: number) =>
    annual ? Math.round(monthly * 0.85) : monthly

  return (
    <>
      <Header />
      <main style={{ backgroundColor: '#1a191c' }}>

        {/* ── Hero ── */}
        <section className="section relative overflow-hidden" style={{ backgroundColor: '#1a191c', paddingTop: 'clamp(6.5rem, 11vw, 10rem)' }}>
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(26,86,200,0.14) 0%, transparent 65%)' }} />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(232,35,26,0.10) 0%, transparent 65%)' }} />

          <div className="container-site relative text-center">
            <span className="type-label block mb-6" style={{ color: '#A8A6B8' }}>Pricing</span>
            <h1
              className="font-heading font-bold mb-6"
              style={{ fontSize: 'clamp(2.75rem, 7vw, 6rem)', lineHeight: 0.95, letterSpacing: '-0.03em', color: '#F0EFFF' }}
            >
              No surprises.{' '}
              <span style={{ background: 'linear-gradient(90deg, #1A56C8, #E8231A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                No hidden fees.
              </span>
            </h1>
            <p className="text-[#A8A6B8] text-lg leading-relaxed max-w-xl mx-auto mb-10">
              Retainer plans built for agencies who need reliable, expert-level output every month — with the flexibility to scale.
            </p>

            {/* Annual / monthly toggle */}
            <div className="inline-flex items-center gap-1 p-1.5 rounded-full border max-w-full" style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)' }}>
              <button
                onClick={() => setAnnual(false)}
                className="px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300"
                style={{
                  background: !annual ? 'rgba(255,255,255,0.1)' : 'transparent',
                  color: !annual ? '#F0EFFF' : '#6A6878',
                  fontFamily: 'var(--font-figtree)',
                }}
              >
                Monthly
              </button>
              <button
                onClick={() => setAnnual(true)}
                className="px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-1.5 sm:gap-2"
                style={{
                  background: annual ? 'rgba(255,255,255,0.1)' : 'transparent',
                  color: annual ? '#F0EFFF' : '#6A6878',
                  fontFamily: 'var(--font-figtree)',
                }}
              >
                Annual
                <span className="text-xs px-2 py-0.5 rounded-full font-bold" style={{ background: 'linear-gradient(90deg, #1A56C8, #E8231A)', color: '#fff' }}>
                  Save 15%
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* ── Pricing cards ── */}
        <section className="pb-8" style={{ backgroundColor: '#1a191c' }}>
          <div className="container-site">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {plans.map((plan) => {
                const isGrad = plan.color === 'gradient'
                const blueCol = 'rgba(26,86,200,0.1)'
                const redCol  = 'rgba(232,35,26,0.1)'
                const cardBg  = isGrad
                  ? 'linear-gradient(#201f23, #201f23) padding-box, linear-gradient(135deg, #1A56C8, #E8231A) border-box'
                  : '#201f23'
                const cardBorder = isGrad ? '1px solid transparent' : '1px solid rgba(255,255,255,0.07)'
                const accentGrad = plan.color === 'blue'
                  ? 'linear-gradient(90deg, #1A56C8, #4A7DE8)'
                  : isGrad
                  ? 'linear-gradient(90deg, #1A56C8, #E8231A)'
                  : 'linear-gradient(90deg, #E8231A, #F04840)'

                return (
                  <div
                    key={plan.name}
                    className="relative rounded-2xl flex flex-col overflow-hidden"
                    style={{ background: cardBg, border: cardBorder }}
                  >
                    {/* Top gradient accent */}
                    <div className="h-[3px] w-full flex-shrink-0" style={{ background: accentGrad }} />

                    {/* Popular badge */}
                    {plan.popular && (
                      <div className="absolute top-4 right-4 sm:top-5 sm:right-5">
                        <span className="text-xs font-bold px-3 py-1 rounded-full text-white" style={{ background: 'linear-gradient(90deg, #1A56C8, #E8231A)', fontFamily: 'var(--font-figtree)' }}>
                          Most popular
                        </span>
                      </div>
                    )}

                    <div className="p-6 sm:p-8 flex flex-col flex-1">
                      {/* Plan label */}
                      <p className="type-label mb-2" style={{ color: plan.color === 'blue' ? '#8AAFF0' : isGrad ? '#8AAFF0' : '#F78880' }}>
                        {plan.tagline}
                      </p>

                      {/* Plan name */}
                      <h2 className="font-heading font-bold text-white mb-3" style={{ fontSize: '1.75rem', letterSpacing: '-0.025em' }}>
                        {plan.name}
                      </h2>

                      {/* Price */}
                      <div className="flex items-baseline gap-1.5 mb-1">
                        <span className="font-heading font-black text-white" style={{ fontSize: '3rem', letterSpacing: '-0.04em', lineHeight: 1 }}>
                          ${displayPrice(plan.monthlyPrice).toLocaleString()}
                        </span>
                        <span className="text-[#6A6878] text-sm">/month</span>
                      </div>
                      {annual && (
                        <p className="text-xs mb-3" style={{ color: plan.color === 'blue' ? '#8AAFF0' : isGrad ? '#8AAFF0' : '#F78880' }}>
                          Billed annually · Save ${((plan.monthlyPrice - displayPrice(plan.monthlyPrice)) * 12).toLocaleString()}/yr
                        </p>
                      )}

                      {/* Hours pill */}
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 w-fit" style={{ background: plan.color === 'blue' ? blueCol : isGrad ? blueCol : redCol, border: `1px solid ${plan.color === 'blue' ? 'rgba(26,86,200,0.25)' : isGrad ? 'rgba(26,86,200,0.25)' : 'rgba(232,35,26,0.25)'}` }}>
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: plan.color === 'blue' ? '#1A56C8' : isGrad ? '#1A56C8' : '#E8231A' }} />
                        <span className="text-xs font-semibold" style={{ color: plan.color === 'blue' ? '#8AAFF0' : isGrad ? '#8AAFF0' : '#F78880', fontFamily: 'var(--font-figtree)' }}>{plan.hours}</span>
                      </div>

                      <p className="text-[#A8A6B8] text-sm leading-relaxed mb-8">{plan.description}</p>

                      {/* Features */}
                      <ul className="space-y-3 mb-10 flex-1">
                        {plan.features.map((f) => (
                          <li key={f.text} className="flex items-start gap-3">
                            <CheckIcon included={f.included} />
                            <span className="text-sm leading-relaxed" style={{ color: f.included ? '#C8C6D4' : '#4A4856' }}>{f.text}</span>
                          </li>
                        ))}
                      </ul>

                      {/* CTA */}
                      <CTAButton
                        href="/contact"
                        variant={plan.popular ? 'primary' : 'secondary'}
                        className="w-full justify-center"
                      >
                        {plan.cta} →
                      </CTAButton>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* ── Need something custom — prominent block ── */}
            <div
              className="mt-8 rounded-2xl overflow-hidden relative"
              style={{
                background: 'linear-gradient(#171619, #171619) padding-box, linear-gradient(135deg, #1A56C8 0%, #E8231A 100%) border-box',
                border: '1px solid transparent',
              }}
            >
              {/* Full-width gradient top bar */}
              <div className="h-[3px] w-full" style={{ background: 'linear-gradient(90deg, #1A56C8, #4A7DE8, #E8231A)' }} />

              {/* Glow orbs */}
              <div className="absolute top-0 left-0 w-64 h-64 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(26,86,200,0.12) 0%, transparent 70%)' }} />
              <div className="absolute bottom-0 right-0 w-48 h-48 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(232,35,26,0.10) 0%, transparent 70%)' }} />

              <div className="relative p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <div className="flex-1">
                  <span className="type-label block mb-3" style={{ color: '#8AAFF0' }}>Enterprise & custom</span>
                  <h3
                    className="font-heading font-bold mb-3"
                    style={{
                      fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                      letterSpacing: '-0.025em',
                      background: 'linear-gradient(90deg, #F0EFFF, #A8A6B8)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      lineHeight: 1.1,
                    }}
                  >
                    Need something custom?
                  </h3>
                  <p className="text-[#A8A6B8] text-sm leading-relaxed max-w-lg">
                    Multi-team setups, dedicated resource blocks, agency partnerships, or bespoke retainer structures — we can build a plan around how you actually work.
                  </p>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 mt-5">
                    {['Volume discounts', 'Dedicated resource', 'White-glove onboarding', 'Custom SLA'].map((tag) => (
                      <span key={tag} className="flex items-center gap-1.5 text-xs" style={{ color: '#8AAFF0' }}>
                        <span className="w-1 h-1 rounded-full bg-[#1A56C8]" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <CTAButton href="/contact" size="lg">Discuss a custom plan →</CTAButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Project-based pricing ── */}
        <section className="section" style={{ backgroundColor: '#201f23' }}>
          <div className="container-site">
            <div className="mb-12">
              <span className="type-label block mb-4" style={{ color: '#A8A6B8' }}>One-off projects</span>
              <h2 className="font-heading font-bold text-white" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)', lineHeight: 1.1, letterSpacing: '-0.025em' }}>
                Project-based pricing
              </h2>
              <p className="text-[#A8A6B8] text-base mt-3 max-w-xl">
                Not ready for a retainer? We take on individual projects too. All prices are from-rates — final scoping confirmed before any work begins.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projectPricing.map((item, i) => (
                <div
                  key={item.service}
                  className="rounded-xl p-6 border group hover:border-[#1A56C8]/30 transition-all duration-300"
                  style={{ background: '#252329', borderColor: 'rgba(255,255,255,0.07)' }}
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold font-heading" style={{ background: i % 2 === 0 ? 'rgba(26,86,200,0.15)' : 'rgba(232,35,26,0.15)', color: i % 2 === 0 ? '#8AAFF0' : '#F78880' }}>
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full" style={{ background: 'rgba(255,255,255,0.05)', color: '#6A6878' }}>
                      {item.timeline}
                    </span>
                  </div>
                  <h3 className="font-heading font-semibold text-white mb-2" style={{ fontSize: '1rem', letterSpacing: '-0.01em' }}>{item.service}</h3>
                  <p className="font-heading font-bold" style={{ fontSize: '1.375rem', letterSpacing: '-0.02em', background: i % 2 === 0 ? 'linear-gradient(90deg, #1A56C8, #4A7DE8)' : 'linear-gradient(90deg, #E8231A, #F04840)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                    From {item.from}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="section" style={{ backgroundColor: '#1a191c' }}>
          <div className="container-site">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-14">
                <span className="type-label block mb-4" style={{ color: '#A8A6B8' }}>FAQ</span>
                <h2 className="font-heading font-bold text-white" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)', lineHeight: 1.1, letterSpacing: '-0.025em' }}>
                  Pricing questions
                </h2>
              </div>

              <div className="space-y-0">
                {faqs.map((faq, i) => (
                  <div key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full text-left py-5 flex items-center justify-between gap-4 group"
                      style={{ fontFamily: 'var(--font-figtree)' }}
                    >
                      <span className="font-semibold text-white group-hover:text-[#8AAFF0] transition-colors duration-200" style={{ fontSize: '0.9375rem' }}>
                        {faq.q}
                      </span>
                      <span
                        className="flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center text-lg font-light transition-all duration-300"
                        style={{
                          borderColor: openFaq === i ? 'rgba(26,86,200,0.5)' : 'rgba(255,255,255,0.12)',
                          background: openFaq === i ? 'rgba(26,86,200,0.1)' : 'transparent',
                          color: openFaq === i ? '#8AAFF0' : '#6A6878',
                          transform: openFaq === i ? 'rotate(45deg)' : 'none',
                        }}
                      >
                        +
                      </span>
                    </button>
                    {openFaq === i && (
                      <p className="text-[#A8A6B8] text-sm leading-relaxed pb-5">
                        {faq.a}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Bottom CTA — no container, creative open layout ── */}
        <section className="section relative overflow-hidden" style={{ backgroundColor: '#201f23' }}>
          {/* Full-width top gradient line */}
          <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #1A56C8, #E8231A, transparent)' }} />

          {/* Background dot grid */}
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

          {/* Glow orbs */}
          <div className="absolute -left-24 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(26,86,200,0.14) 0%, transparent 70%)' }} />
          <div className="absolute -right-24 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(232,35,26,0.12) 0%, transparent 70%)' }} />

          <div className="container-site relative text-center">
            {/* Slash divider motif */}
            <div className="flex items-center justify-center gap-2 mb-10">
              <div className="h-px w-16" style={{ background: 'linear-gradient(to right, transparent, rgba(26,86,200,0.5))' }} />
              <div className="flex gap-1">
                <span className="inline-block w-0.5 h-6 rounded-sm" style={{ background: 'linear-gradient(to bottom, #1A56C8, #4A7DE8)', transform: 'skewX(-12deg)' }} />
                <span className="inline-block w-0.5 h-6 rounded-sm" style={{ background: 'linear-gradient(to bottom, #E8231A, #F04840)', transform: 'skewX(-12deg)' }} />
              </div>
              <div className="h-px w-16" style={{ background: 'linear-gradient(to left, transparent, rgba(232,35,26,0.5))' }} />
            </div>

            {/* Giant heading */}
            <h2
              className="font-heading font-bold mb-6"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 5.5rem)',
                lineHeight: 1.05,
                letterSpacing: '-0.04em',
                paddingBottom: '0.15em',
                background: 'linear-gradient(120deg, #F0EFFF 0%, #F0EFFF 40%, #8AAFF0 70%, #F78880 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Ready to get started?
            </h2>

            <p className="text-[#A8A6B8] text-lg leading-relaxed max-w-lg mx-auto mb-10">
              Tell us about your agency and what you need. We&apos;ll confirm which plan fits and kick off within 24 hours.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
              <CTAButton href="/contact" size="lg">Start a conversation →</CTAButton>
              <CTAButton href="/work" size="lg" variant="secondary">See our work first</CTAButton>
            </div>

            {/* Three trust chips */}
            <div className="flex flex-wrap items-center justify-center gap-8">
              {[
                { icon: '⚡', label: 'Instant response' },
                { icon: '🔒', label: 'NDA on request' },
                { icon: '↺', label: 'Cancel anytime' },
              ].map((chip) => (
                <div key={chip.label} className="flex items-center gap-2.5">
                  <span className="text-base">{chip.icon}</span>
                  <span className="text-sm font-medium" style={{ color: '#6A6878' }}>{chip.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
