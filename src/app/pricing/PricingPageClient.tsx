'use client'

import { useEffect, useState } from 'react'
import CTAButton from '@/components/shared/CTAButton'
import { cmsField, cmsSection } from '@/lib/cms-attrs'
import {
  DEFAULT_PLAN_FEATURES,
  parsePriceNumber,
  parsePricingFeatures,
} from '@/lib/cms-structured'

const defaultPlans = [
  {
    name: 'Starter',
    tagline: 'Occasional overflow',
    monthlyPrice: 1000,
    annualPrice: 850,
    description: 'For agencies testing the waters with white-label support. A reliable extra pair of hands without the overhead.',
    hours: '42 hrs / month',
    color: 'blue' as const,
    popular: false,
    features: DEFAULT_PLAN_FEATURES[1],
    cta: 'Get started',
  },
  {
    name: 'Growth',
    tagline: 'Most popular',
    monthlyPrice: 2000,
    annualPrice: 1700,
    description: 'Our most-used plan. Designed for agencies scaling client work with consistent, reliable demand every month.',
    hours: '85 hrs / month',
    color: 'gradient' as const,
    popular: true,
    features: DEFAULT_PLAN_FEATURES[2],
    cta: 'Start with Growth',
  },
  {
    name: 'Scale',
    tagline: 'Full team overflow',
    monthlyPrice: 3000,
    annualPrice: 2550,
    description: 'For established agencies that need a committed, always-on design and development partner embedded in their workflow.',
    hours: '168 hrs / month',
    color: 'red' as const,
    popular: false,
    features: DEFAULT_PLAN_FEATURES[3],
    cta: 'Talk to us',
  },
]

const defaultProjectPricing = [
  { service: 'Landing page design', from: '$600', timeline: '24–48h' },
  { service: 'Full website design (5–10 pages)', from: '$2,400', timeline: '5–7 days' },
  { service: 'Shopify custom theme', from: '$2,800', timeline: '7–14 days' },
  { service: 'WordPress build', from: '$1,800', timeline: '5–10 days' },
  { service: 'Design system / component library', from: '$2,200', timeline: '7–12 days' },
  { service: 'CRO test design (per variant)', from: '$350', timeline: '24h' },
]

const defaultFaqs = [
  {
    q: 'Do unused hours roll over?',
    a: "Hours are scoped per month and don't roll over, but we're flexible — if you're consistently using less than your plan, we'll suggest downsizing. If you need more in a given month, top-up hours are available.",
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
      style={{ background: '#ffffff', color: '#1a191c', fontSize: '12px', lineHeight: 1 }}
    >
      ✓
    </span>
  ) : (
    <span
      className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
      style={{ background: 'rgba(255,255,255,0.07)', color: '#3A3848', fontSize: '12px' }}
    >
      –
    </span>
  )
}

export default function PricingPageClient({
  cms = {},
  visibleSectionIds = ['hero', 'plans', 'project_pricing', 'faq', 'cta'],
}: {
  cms?: Record<string, string>
  visibleSectionIds?: string[]
}) {
  const [annual, setAnnual] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [liveOverrides, setLiveOverrides] = useState<Record<string, string>>({})

  useEffect(() => {
    const onLiveField = (e: Event) => {
      const detail = (e as CustomEvent<{ page?: string; field?: string; value?: string }>).detail
      if (!detail || detail.page !== 'pricing' || typeof detail.field !== 'string' || typeof detail.value !== 'string') {
        return
      }
      setLiveOverrides((prev) => ({ ...prev, [detail.field!]: detail.value! }))
    }
    window.addEventListener('cms-live-field', onLiveField)
    return () => window.removeEventListener('cms-live-field', onLiveField)
  }, [])

  const effectiveCms = { ...cms, ...liveOverrides }

  const monthlyLabel = effectiveCms['hero.monthly_label'] || 'Monthly'
  const annualLabel = effectiveCms['hero.annual_label'] || 'Annual'
  const annualBadge = effectiveCms['hero.annual_badge'] || 'Save 15%'
  const popularBadge = effectiveCms['plans.plan2_popular_badge'] || 'Most popular'

  const plans = defaultPlans.map((p, idx) => {
    const n = idx + 1
    const monthlyPrice = parsePriceNumber(effectiveCms[`plans.plan${n}_monthly_price`], p.monthlyPrice)
    const annualPrice = parsePriceNumber(
      effectiveCms[`plans.plan${n}_annual_price`],
      Math.round(monthlyPrice * 0.85)
    )
    const features = parsePricingFeatures(effectiveCms[`plans.plan${n}_features`], p.features)

    return {
      ...p,
      n,
      name: effectiveCms[`plans.plan${n}_name`] || p.name,
      tagline: effectiveCms[`plans.plan${n}_tagline`] || p.tagline,
      monthlyPrice,
      annualPrice,
      hours: effectiveCms[`plans.plan${n}_hours`] || p.hours,
      description: effectiveCms[`plans.plan${n}_desc`] || p.description,
      features,
      cta: effectiveCms[`plans.plan${n}_cta`] || p.cta,
    }
  })

  const projectPricing = defaultProjectPricing.map((item, idx) => {
    const n = idx + 1
    return {
      n,
      service: effectiveCms[`project_pricing.item${n}_service`] || item.service,
      timeline: effectiveCms[`project_pricing.item${n}_timeline`] || item.timeline,
      from: effectiveCms[`project_pricing.item${n}_price`] || item.from,
    }
  })

  const faqs = defaultFaqs.map((faq, idx) => {
    const n = idx + 1
    return {
      n,
      q: effectiveCms[`faq.q${n}`] || faq.q,
      a: effectiveCms[`faq.a${n}`] || faq.a,
    }
  })

  const renderSection = (sectionId: string) => {
    switch (sectionId) {
      case 'hero':
        return (
          <section
            key="hero"
            {...cmsSection('pricing', 'hero', 'Pricing Hero')}
            className="relative overflow-hidden"
            style={{
              backgroundColor: '#1a191c',
              paddingTop: 'clamp(7rem, 12vw, 10rem)',
              paddingBottom: 'clamp(3rem, 6vw, 5rem)',
            }}
          >
            <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(26,86,200,0.14) 0%, transparent 65%)' }} />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(232,35,26,0.10) 0%, transparent 65%)' }} />

            <div className="container-site relative text-center">
              <span
                className="type-label block mb-5"
                style={{ color: '#A8A6B8' }}
                {...cmsField('pricing', 'hero', 'eyebrow', 'text', 'Eyebrow')}
              >
                {effectiveCms['hero.eyebrow'] || 'Pricing'}
              </span>
              <h1 className="type-hero mb-6" style={{ color: '#F0EFFF' }}>
                <span {...cmsField('pricing', 'hero', 'heading_line1', 'text', 'Heading — Line 1')}>
                  {effectiveCms['hero.heading_line1'] || 'No surprises.'}
                </span>{' '}
                <span
                  style={{ background: 'linear-gradient(90deg, #1A56C8, #E8231A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
                  {...cmsField('pricing', 'hero', 'heading_line2', 'text', 'Heading — Line 2')}
                >
                  {effectiveCms['hero.heading_line2'] || 'No hidden fees.'}
                </span>
              </h1>
              <p
                className="text-[#A8A6B8] type-lead max-w-2xl mx-auto mb-10"
                {...cmsField('pricing', 'hero', 'lead', 'textarea', 'Lead Paragraph')}
              >
                {effectiveCms['hero.lead'] ||
                  'Retainer plans built for agencies who need reliable, expert-level output every month — with the flexibility to scale.'}
              </p>

              {/* Annual / monthly toggle */}
              <div className="inline-flex items-center gap-1 p-1.5 rounded-full border max-w-full" style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)' }}>
                <button
                  type="button"
                  onClick={() => setAnnual(false)}
                  className="px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300"
                  style={{
                    background: !annual ? 'rgba(255,255,255,0.1)' : 'transparent',
                    color: !annual ? '#F0EFFF' : '#6A6878',
                    fontFamily: 'var(--font-figtree)',
                  }}
                >
                  {monthlyLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setAnnual(true)}
                  className="px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-1.5 sm:gap-2"
                  style={{
                    background: annual ? 'rgba(255,255,255,0.1)' : 'transparent',
                    color: annual ? '#F0EFFF' : '#6A6878',
                    fontFamily: 'var(--font-figtree)',
                  }}
                >
                  {annualLabel}
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-bold"
                    style={{ background: 'linear-gradient(90deg, #1A56C8, #E8231A)', color: '#fff' }}
                    {...cmsField('pricing', 'hero', 'annual_badge', 'text', 'Annual Discount Badge')}
                  >
                    {annualBadge}
                  </span>
                </button>
              </div>
            </div>
          </section>
        )

      case 'plans':
        return (
          <section
            key="plans"
            {...cmsSection('pricing', 'plans', 'Retainer Plans & Enterprise')}
            className="pb-8"
            style={{ backgroundColor: '#1a191c' }}
          >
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
                      key={plan.n}
                      className="relative rounded-2xl flex flex-col overflow-hidden"
                      style={{ background: cardBg, border: cardBorder }}
                    >
                      <div className="h-[3px] w-full flex-shrink-0" style={{ background: accentGrad }} />

                      {plan.popular && (
                        <div className="absolute top-4 right-4 sm:top-5 sm:right-5">
                          <span
                            className="text-xs font-bold px-3 py-1 rounded-full text-white"
                            style={{ background: 'linear-gradient(90deg, #1A56C8, #E8231A)', fontFamily: 'var(--font-figtree)' }}
                            {...cmsField('pricing', 'plans', 'plan2_popular_badge', 'text', 'Plan 2 — Corner Badge')}
                          >
                            {popularBadge}
                          </span>
                        </div>
                      )}

                      <div className="p-6 sm:p-8 flex flex-col flex-1">
                        <p
                          className="type-label mb-2"
                          style={{ color: plan.color === 'blue' ? '#8AAFF0' : isGrad ? '#8AAFF0' : '#F78880' }}
                          {...cmsField('pricing', 'plans', `plan${plan.n}_tagline`, 'text', `Plan ${plan.n} — Tagline`)}
                        >
                          {plan.tagline}
                        </p>

                        <h2
                          className="font-heading font-bold text-white mb-3"
                          style={{ fontSize: '1.75rem', letterSpacing: '-0.025em' }}
                          {...cmsField('pricing', 'plans', `plan${plan.n}_name`, 'text', `Plan ${plan.n} — Name`)}
                        >
                          {plan.name}
                        </h2>

                        <div className="flex items-baseline gap-1.5 mb-1">
                          <span
                            className="font-heading font-black text-white"
                            style={{ fontSize: '3rem', letterSpacing: '-0.04em', lineHeight: 1 }}
                            data-cms-live-managed="true"
                            {...cmsField(
                              'pricing',
                              'plans',
                              annual ? `plan${plan.n}_annual_price` : `plan${plan.n}_monthly_price`,
                              'text',
                              annual
                                ? `Plan ${plan.n} — Annual Price ($ / mo)`
                                : `Plan ${plan.n} — Monthly Price ($)`
                            )}
                          >
                            ${(annual ? plan.annualPrice : plan.monthlyPrice).toLocaleString()}
                          </span>
                          <span className="text-[#6A6878] text-sm">/month</span>
                        </div>
                        {annual && (
                          <p className="text-xs mb-3" style={{ color: plan.color === 'blue' ? '#8AAFF0' : isGrad ? '#8AAFF0' : '#F78880' }}>
                            {plan.monthlyPrice > plan.annualPrice
                              ? `Billed annually · Save $${((plan.monthlyPrice - plan.annualPrice) * 12).toLocaleString()}/yr`
                              : 'Billed annually'}
                          </p>
                        )}

                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 w-fit" style={{ background: plan.color === 'blue' ? blueCol : isGrad ? blueCol : redCol, border: `1px solid ${plan.color === 'blue' ? 'rgba(26,86,200,0.25)' : isGrad ? 'rgba(26,86,200,0.25)' : 'rgba(232,35,26,0.25)'}` }}>
                          <span className="w-1.5 h-1.5 rounded-full" style={{ background: plan.color === 'blue' ? '#1A56C8' : isGrad ? '#1A56C8' : '#E8231A' }} />
                          <span
                            className="text-xs font-semibold"
                            style={{ color: plan.color === 'blue' ? '#8AAFF0' : isGrad ? '#8AAFF0' : '#F78880', fontFamily: 'var(--font-figtree)' }}
                            {...cmsField('pricing', 'plans', `plan${plan.n}_hours`, 'text', `Plan ${plan.n} — Hours Badge`)}
                          >
                            {plan.hours}
                          </span>
                        </div>

                        <p
                          className="text-[#A8A6B8] type-body-sm mb-8"
                          {...cmsField('pricing', 'plans', `plan${plan.n}_desc`, 'textarea', `Plan ${plan.n} — Description`)}
                        >
                          {plan.description}
                        </p>

                        <ul
                          className="space-y-3 mb-10 flex-1"
                          {...cmsField(
                            'pricing',
                            'plans',
                            `plan${plan.n}_features`,
                            'pricing_features',
                            `Plan ${plan.n} — Feature Bullet Points`
                          )}
                        >
                          {plan.features.map((f, fIdx) => (
                            <li key={`${plan.n}-${fIdx}-${f.text}`} className="flex items-start gap-3">
                              <CheckIcon included={f.included} />
                              <span className="text-[14px] sm:text-[16px] leading-relaxed" style={{ color: f.included ? '#D4D2E0' : '#585668' }}>{f.text}</span>
                            </li>
                          ))}
                        </ul>

                        <CTAButton
                          href="/contact"
                          variant={plan.popular ? 'primary' : 'secondary'}
                          className="w-full justify-center"
                        >
                          <span {...cmsField('pricing', 'plans', `plan${plan.n}_cta`, 'text', `Plan ${plan.n} — CTA Label`)}>
                            {plan.cta}
                          </span>{' '}
                          →
                        </CTAButton>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Enterprise custom block */}
              <div
                className="mt-8 rounded-2xl overflow-hidden relative"
                style={{
                  background: 'linear-gradient(#171619, #171619) padding-box, linear-gradient(135deg, #1A56C8 0%, #E8231A 100%) border-box',
                  border: '1px solid transparent',
                }}
              >
                <div className="h-[3px] w-full" style={{ background: 'linear-gradient(90deg, #1A56C8, #4A7DE8, #E8231A)' }} />
                <div className="absolute top-0 left-0 w-64 h-64 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(26,86,200,0.12) 0%, transparent 70%)' }} />
                <div className="absolute bottom-0 right-0 w-48 h-48 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(232,35,26,0.10) 0%, transparent 70%)' }} />

                <div className="relative p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                  <div className="flex-1">
                    <span
                      className="type-label block mb-3"
                      style={{ color: '#8AAFF0' }}
                      {...cmsField('pricing', 'plans', 'ent_eyebrow', 'text', 'Enterprise — Eyebrow')}
                    >
                      {effectiveCms['plans.ent_eyebrow'] || 'Enterprise & custom'}
                    </span>
                    <h3
                      className="type-sub-title mb-3"
                      style={{
                        background: 'linear-gradient(90deg, #F0EFFF, #A8A6B8)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                      {...cmsField('pricing', 'plans', 'ent_heading', 'text', 'Enterprise — Heading')}
                    >
                      {effectiveCms['plans.ent_heading'] || 'Need something custom?'}
                    </h3>
                    <p
                      className="text-[#A8A6B8] type-body max-w-lg"
                      {...cmsField('pricing', 'plans', 'ent_body', 'textarea', 'Enterprise — Description')}
                    >
                      {effectiveCms['plans.ent_body'] ||
                        'Multi-team setups, dedicated resource blocks, agency partnerships, or bespoke retainer structures — we can build a plan around how you actually work.'}
                    </p>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 mt-5">
                      {['Volume discounts', 'Dedicated resource', 'White-glove onboarding', 'Custom SLA'].map((tag) => (
                        <span key={tag} className="flex items-center gap-1.5 text-[14px]" style={{ color: '#8AAFF0' }}>
                          <span className="w-1 h-1 rounded-full bg-[#1A56C8]" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <CTAButton href="/contact" size="lg">
                      <span {...cmsField('pricing', 'plans', 'ent_cta', 'text', 'Enterprise — Button Label')}>
                        {effectiveCms['plans.ent_cta'] || 'Discuss a custom plan →'}
                      </span>
                    </CTAButton>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )

      case 'project_pricing':
        return (
          <section
            key="project_pricing"
            {...cmsSection('pricing', 'project_pricing', 'Project-Based Pricing')}
            className="section"
            style={{ backgroundColor: '#201f23' }}
          >
            <div className="container-site">
              <div className="mb-12">
                <span
                  className="type-label block mb-4"
                  style={{ color: '#A8A6B8' }}
                  {...cmsField('pricing', 'project_pricing', 'eyebrow', 'text', 'Eyebrow')}
                >
                  {effectiveCms['project_pricing.eyebrow'] || 'One-off projects'}
                </span>
                <h2
                  className="type-section-title text-white"
                  {...cmsField('pricing', 'project_pricing', 'heading', 'text', 'Heading')}
                >
                  {effectiveCms['project_pricing.heading'] || 'Project-based pricing'}
                </h2>
                <p
                  className="text-[#A8A6B8] type-lead mt-3 max-w-xl"
                  {...cmsField('pricing', 'project_pricing', 'subline', 'textarea', 'Subline')}
                >
                  {effectiveCms['project_pricing.subline'] ||
                    'Not ready for a retainer? We take on individual projects too. All prices are from-rates — final scoping confirmed before any work begins.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {projectPricing.map((item, i) => (
                  <div
                    key={item.n}
                    className="rounded-xl p-6 border group hover:border-[#1A56C8]/30 transition-all duration-300"
                    style={{ background: '#252329', borderColor: 'rgba(255,255,255,0.07)' }}
                  >
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-[14px] font-bold font-heading" style={{ background: i % 2 === 0 ? 'rgba(26,86,200,0.15)' : 'rgba(232,35,26,0.15)', color: i % 2 === 0 ? '#8AAFF0' : '#F78880' }}>
                        {String(i + 1).padStart(2, '0')}
                      </div>
                      <span
                        className="text-[14px] px-2.5 py-1 rounded-full"
                        style={{ background: 'rgba(255,255,255,0.06)', color: '#9A98AA' }}
                        {...cmsField('pricing', 'project_pricing', `item${item.n}_timeline`, 'text', `Item 0${item.n} — Timeline`)}
                      >
                        {item.timeline}
                      </span>
                    </div>
                    <h3
                      className="font-heading font-semibold text-white mb-2 text-[18px]"
                      style={{ letterSpacing: '-0.01em' }}
                      {...cmsField('pricing', 'project_pricing', `item${item.n}_service`, 'text', `Item 0${item.n} — Service`)}
                    >
                      {item.service}
                    </h3>
                    <p className="font-heading font-bold text-[22px]" style={{ letterSpacing: '-0.02em', background: i % 2 === 0 ? 'linear-gradient(90deg, #1A56C8, #4A7DE8)' : 'linear-gradient(90deg, #E8231A, #F04840)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                      From{' '}
                      <span {...cmsField('pricing', 'project_pricing', `item${item.n}_price`, 'text', `Item 0${item.n} — Starting Price`)}>
                        {item.from}
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )

      case 'faq':
        return (
          <section
            key="faq"
            {...cmsSection('pricing', 'faq', 'Pricing FAQs')}
            className="section"
            style={{ backgroundColor: '#1a191c' }}
          >
            <div className="container-site">
              <div className="max-w-2xl mx-auto">
                <div className="text-center mb-14">
                  <span
                    className="type-label block mb-4"
                    style={{ color: '#A8A6B8' }}
                    {...cmsField('pricing', 'faq', 'eyebrow', 'text', 'Eyebrow')}
                  >
                    {effectiveCms['faq.eyebrow'] || 'FAQ'}
                  </span>
                  <h2
                    className="type-section-title text-white"
                    {...cmsField('pricing', 'faq', 'heading', 'text', 'Heading')}
                  >
                    {effectiveCms['faq.heading'] || 'Pricing questions'}
                  </h2>
                </div>

                <div className="space-y-0">
                  {faqs.map((faq, i) => (
                    <div key={faq.n} style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                      <button
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        className="w-full text-left py-5 flex items-center justify-between gap-4 group"
                        style={{ fontFamily: 'var(--font-figtree)' }}
                      >
                        <span
                          className="font-semibold text-white group-hover:text-[#8AAFF0] transition-colors duration-200 text-[16px] sm:text-[18px]"
                          {...cmsField('pricing', 'faq', `q${faq.n}`, 'text', `Question ${faq.n}`)}
                        >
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
                        <p
                          className="text-[#A8A6B8] type-body pb-5"
                          {...cmsField('pricing', 'faq', `a${faq.n}`, 'textarea', `Answer ${faq.n}`)}
                        >
                          {faq.a}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )

      case 'cta':
        return (
          <section
            key="cta"
            {...cmsSection('pricing', 'cta', 'Bottom CTA')}
            className="section relative overflow-hidden"
            style={{ backgroundColor: '#201f23' }}
          >
            <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #1A56C8, #E8231A, transparent)' }} />
            <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
            <div className="absolute -left-24 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(26,86,200,0.14) 0%, transparent 70%)' }} />
            <div className="absolute -right-24 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(232,35,26,0.12) 0%, transparent 70%)' }} />

            <div className="container-site relative text-center">
              <div className="flex items-center justify-center gap-2 mb-10">
                <div className="h-px w-16" style={{ background: 'linear-gradient(to right, transparent, rgba(26,86,200,0.5))' }} />
                <div className="flex gap-1">
                  <span className="inline-block w-0.5 h-6 rounded-sm" style={{ background: 'linear-gradient(to bottom, #1A56C8, #4A7DE8)', transform: 'skewX(-12deg)' }} />
                  <span className="inline-block w-0.5 h-6 rounded-sm" style={{ background: 'linear-gradient(to bottom, #E8231A, #F04840)', transform: 'skewX(-12deg)' }} />
                </div>
                <div className="h-px w-16" style={{ background: 'linear-gradient(to left, transparent, rgba(232,35,26,0.5))' }} />
              </div>

              <h2
                className="type-hero mb-6"
                style={{
                  lineHeight: 1.05,
                  paddingBottom: '0.15em',
                  background: 'linear-gradient(120deg, #F0EFFF 0%, #F0EFFF 40%, #8AAFF0 70%, #F78880 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
                {...cmsField('pricing', 'cta', 'heading', 'text', 'Heading')}
              >
                {effectiveCms['cta.heading'] || 'Ready to get started?'}
              </h2>

              <p
                className="text-[#A8A6B8] type-lead max-w-lg mx-auto mb-10"
                {...cmsField('pricing', 'cta', 'lead', 'textarea', 'Lead Paragraph')}
              >
                {effectiveCms['cta.lead'] ||
                  "Tell us about your agency and what you need. We'll confirm which plan fits and kick off within 24 hours."}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
                <CTAButton href="/contact" size="lg">
                  <span {...cmsField('pricing', 'cta', 'cta1_text', 'text', 'Primary Button Label')}>
                    {effectiveCms['cta.cta1_text'] || 'Start a conversation →'}
                  </span>
                </CTAButton>
                <CTAButton href="/work" size="lg" variant="secondary">
                  <span {...cmsField('pricing', 'cta', 'cta2_text', 'text', 'Secondary Button Label')}>
                    {effectiveCms['cta.cta2_text'] || 'See our work first'}
                  </span>
                </CTAButton>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-8">
                {[
                  { icon: '⚡', label: 'Instant response' },
                  { icon: '🔒', label: 'NDA on request' },
                  { icon: '↺', label: 'Cancel anytime' },
                ].map((chip) => (
                  <div key={chip.label} className="flex items-center gap-2.5">
                    <span className="text-[16px]">{chip.icon}</span>
                    <span className="text-[14px] sm:text-[16px] font-medium" style={{ color: '#8E8C9E' }}>{chip.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )

      default:
        return null
    }
  }

  return <>{visibleSectionIds.map((id) => renderSection(id))}</>
}
