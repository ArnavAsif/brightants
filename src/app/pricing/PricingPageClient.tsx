'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import CTAButton from '@/components/shared/CTAButton'
import FaqAccordion from '@/components/shared/FaqAccordion'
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

                <FaqAccordion
                  idPrefix="pricing-faq"
                  items={faqs.map((faq) => ({
                    id: faq.n,
                    question: faq.q,
                    answer: faq.a,
                    questionCmsAttrs: cmsField('pricing', 'faq', `q${faq.n}`, 'text', `Question ${faq.n}`),
                    answerCmsAttrs: cmsField('pricing', 'faq', `a${faq.n}`, 'textarea', `Answer ${faq.n}`),
                  }))}
                />
              </div>
            </div>
          </section>
        )

      case 'cta': {
        const ctaHeading = effectiveCms['cta.heading'] || 'Ready to get started?'
        const ctaHeadingWords = ctaHeading.trim().split(/\s+/)
        const ctaHeadingAccent =
          ctaHeadingWords.length > 1 ? ctaHeadingWords[ctaHeadingWords.length - 1] : ''
        const ctaHeadingPrefix =
          ctaHeadingWords.length > 1 ? ctaHeadingWords.slice(0, -1).join(' ') : ctaHeading

        return (
          <section
            key="cta"
            {...cmsSection('pricing', 'cta', 'Bottom CTA')}
            className="relative"
            style={{
              backgroundColor: '#201f23',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              paddingBlock: 'clamp(3.25rem, 6vw, 5.3rem)',
            }}
          >
            <div className="container-site">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Left Column — Pill Badge, Bold Display Heading & Lead */}
                <div className="lg:col-span-7 text-left">
                  {/* Brand Slash Pill Badge */}
                  <div
                    className="inline-flex items-center rounded-full"
                    style={{
                      gap: '10px',
                      padding: '8px 18px',
                      marginBottom: '28px',
                      border: '1px solid rgba(255,255,255,0.12)',
                      backgroundColor: 'rgba(26,25,28,0.65)',
                    }}
                  >
                    <span className="inline-flex items-center" style={{ gap: '3.5px' }} aria-hidden="true">
                      <span
                        className="inline-block rounded-full"
                        style={{
                          width: '2.5px',
                          height: '14px',
                          backgroundColor: '#1A56C8',
                          transform: 'skewX(-16deg)',
                        }}
                      />
                      <span
                        className="inline-block rounded-full"
                        style={{
                          width: '2.5px',
                          height: '14px',
                          backgroundColor: '#4A7DE8',
                          transform: 'skewX(-16deg)',
                        }}
                      />
                      <span
                        className="inline-block rounded-full"
                        style={{
                          width: '2.5px',
                          height: '14px',
                          backgroundColor: '#E8231A',
                          transform: 'skewX(-16deg)',
                        }}
                      />
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-figtree), system-ui, sans-serif',
                        fontSize: '14px',
                        fontWeight: 500,
                        color: '#F0EFFF',
                        letterSpacing: '-0.01em',
                      }}
                      {...cmsField('pricing', 'cta', 'badge', 'text', 'Top Badge Label')}
                    >
                      {effectiveCms['cta.badge'] || "Let's Collaborate"}
                    </span>
                  </div>

                  {/* Display Heading */}
                  <h2
                    className="text-white"
                    style={{
                      fontFamily: 'var(--font-figtree), system-ui, sans-serif',
                      fontSize: 'clamp(2.5rem, 4.8vw, 4.25rem)',
                      fontWeight: 800,
                      lineHeight: 1.05,
                      letterSpacing: '-0.035em',
                      marginBottom: '24px',
                      maxWidth: '540px',
                    }}
                    {...cmsField('pricing', 'cta', 'heading', 'text', 'Heading')}
                  >
                    {ctaHeadingAccent ? (
                      <>
                        {ctaHeadingPrefix}{' '}
                        <span
                          style={{
                            background: 'linear-gradient(90deg, #1E6BFF 0%, #7C5CFF 48%, #F0283C 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                          }}
                        >
                          {ctaHeadingAccent}
                        </span>
                      </>
                    ) : (
                      ctaHeading
                    )}
                  </h2>

                  {/* Lead Copy */}
                  <p
                    className="text-[#A8A6B8]"
                    style={{
                      fontSize: 'clamp(1rem, 1.25vw, 1.125rem)',
                      lineHeight: 1.65,
                      maxWidth: '470px',
                    }}
                    {...cmsField('pricing', 'cta', 'lead', 'textarea', 'Lead Paragraph')}
                  >
                    {effectiveCms['cta.lead'] ||
                      "Tell us about your agency and what you need. We'll confirm which plan fits and kick off within 24 hours."}
                  </p>
                </div>

                {/* Right Column — Gradient-Border Action Card */}
                <div className="lg:col-span-5 flex lg:justify-end">
                  <div
                    className="w-full"
                    style={{
                      maxWidth: '460px',
                      borderRadius: '24px',
                      padding: '32px 32px 26px',
                      background:
                        'linear-gradient(125deg, #1c1f2b 0%, #1a191c 28%, #1a191c 72%, #251a1d 100%) padding-box, linear-gradient(120deg, #2563EB 0%, rgba(160,158,185,0.22) 50%, #E8231A 100%) border-box',
                      border: '1.5px solid transparent',
                      boxShadow:
                        '-8px 0 26px -16px rgba(26,86,200,0.4), 8px 0 26px -16px rgba(232,35,26,0.4), 0 18px 44px rgba(0,0,0,0.38)',
                    }}
                  >
                    {/* Pill Gradient Primary CTA */}
                    <Link
                      href="/contact"
                      className="relative flex w-full items-center justify-center rounded-full text-white overflow-hidden group transition-transform duration-300"
                      style={{
                        padding: '16px 28px',
                        fontFamily: 'var(--font-figtree), system-ui, sans-serif',
                        fontSize: '17px',
                        fontWeight: 600,
                        letterSpacing: '-0.01em',
                      }}
                    >
                      <span
                        className="absolute inset-0"
                        style={{
                          background: 'linear-gradient(90deg, #0F6BFF 0%, #2457D6 35%, #E8231A 100%)',
                        }}
                      />
                      <span
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{
                          background: 'linear-gradient(90deg, #E8231A 0%, #2457D6 65%, #0F6BFF 100%)',
                        }}
                      />
                      <span
                        className="relative"
                        {...cmsField('pricing', 'cta', 'cta1_text', 'text', 'Primary Button Label')}
                      >
                        {effectiveCms['cta.cta1_text'] || 'Start a conversation →'}
                      </span>
                    </Link>

                    {/* Divider */}
                    <div
                      style={{
                        height: '1px',
                        width: '100%',
                        backgroundColor: 'rgba(255,255,255,0.08)',
                        marginTop: '28px',
                        marginBottom: '24px',
                      }}
                    />

                    {/* 3-Column Trust Row */}
                    <div className="grid grid-cols-3 text-center">
                      {/* Instant Response */}
                      <div
                        className="flex flex-col items-center"
                        style={{
                          gap: '10px',
                          padding: '2px 8px',
                          borderRight: '1px solid rgba(255,255,255,0.09)',
                        }}
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                          style={{ color: '#2F80FF' }}
                        >
                          <path
                            d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z"
                            fill="currentColor"
                          />
                        </svg>
                        <span
                          style={{
                            fontSize: '13px',
                            fontWeight: 500,
                            lineHeight: 1.35,
                            color: '#E2E0EE',
                          }}
                        >
                          Instant
                          <span className="block">Response</span>
                        </span>
                      </div>

                      {/* NDA Available */}
                      <div
                        className="flex flex-col items-center"
                        style={{
                          gap: '10px',
                          padding: '2px 8px',
                          borderRight: '1px solid rgba(255,255,255,0.09)',
                        }}
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                          style={{ color: '#F0EFFF' }}
                        >
                          <path
                            d="M7 10V7.5C7 4.74 9.24 2.5 12 2.5C14.76 2.5 17 4.74 17 7.5V10"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                          <rect
                            x="5"
                            y="10"
                            width="14"
                            height="11"
                            rx="2.5"
                            fill="currentColor"
                          />
                          <circle cx="12" cy="15.2" r="1.35" fill="#1a191c" />
                          <path
                            d="M12 16.2V18"
                            stroke="#1a191c"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                        <span
                          style={{
                            fontSize: '13px',
                            fontWeight: 500,
                            lineHeight: 1.35,
                            color: '#E2E0EE',
                          }}
                        >
                          NDA
                          <span className="block">Available</span>
                        </span>
                      </div>

                      {/* Flexible Engagement */}
                      <div
                        className="flex flex-col items-center"
                        style={{
                          gap: '10px',
                          padding: '2px 8px',
                        }}
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                          style={{ color: '#F03E3E' }}
                        >
                          <path
                            d="M20 11A8 8 0 0 0 6.34 5.34L4 7.5"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M4 3.5V7.5H8"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M4 13A8 8 0 0 0 17.66 18.66L20 16.5"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M20 20.5V16.5H16"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span
                          style={{
                            fontSize: '13px',
                            fontWeight: 500,
                            lineHeight: 1.35,
                            color: '#E2E0EE',
                          }}
                        >
                          Flexible
                          <span className="block">Engagement</span>
                        </span>
                      </div>
                    </div>

                    {/* Footer Reply Note */}
                    <div
                      className="flex items-center justify-center"
                      style={{
                        marginTop: '24px',
                        gap: '8px',
                        fontSize: '13px',
                        color: '#9A98AA',
                      }}
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                        className="flex-shrink-0"
                        style={{ color: '#B4B2C4' }}
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="9"
                          stroke="currentColor"
                          strokeWidth="1.8"
                        />
                        <path
                          d="M12 7.5V12L15 13.8"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span
                        {...cmsField('pricing', 'cta', 'reply_note', 'text', 'Card Footer Note')}
                      >
                        {effectiveCms['cta.reply_note'] || 'Usually reply within 24 hours'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )
      }

      default:
        return null
    }
  }

  return <>{visibleSectionIds.map((id) => renderSection(id))}</>
}
