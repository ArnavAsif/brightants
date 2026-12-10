'use client'

import FaqAccordion from '@/components/shared/FaqAccordion'
import type { ServiceFaqItem } from '@/lib/services-data'
import type { AllowedCmsPage } from '@/lib/admin-api'
import { cmsField, cmsSection } from '@/lib/cms-attrs'

interface ServiceFaqSectionProps {
  items: ServiceFaqItem[]
  serviceTitle: string
  cmsPageId?: AllowedCmsPage
  cms?: Record<string, string>
}

export default function ServiceFaqSection({
  items,
  serviceTitle,
  cmsPageId,
  cms = {},
}: ServiceFaqSectionProps) {
  const eyebrow = cms['faq.eyebrow'] || 'FAQ'
  const heading = cms['faq.heading'] || `${serviceTitle} FAQs`

  const resolvedItems = items.map((faq, idx) => {
    const n = idx + 1
    return {
      id: n,
      question: cms[`faq.faq${n}_q`] || faq.question,
      answer: cms[`faq.faq${n}_a`] || faq.answer,
      questionCmsAttrs: cmsPageId
        ? cmsField(cmsPageId, 'faq', `faq${n}_q`, 'text', `Question ${n}`)
        : undefined,
      answerCmsAttrs: cmsPageId
        ? cmsField(cmsPageId, 'faq', `faq${n}_a`, 'textarea', `Answer ${n}`)
        : undefined,
    }
  })

  return (
    <section
      {...(cmsPageId ? cmsSection(cmsPageId, 'faq', 'Service FAQs') : {})}
      className="section bg-[#201f23] border-t border-white/[0.06]"
    >
      <div className="container-site">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-14">
            <span
              className="type-label block mb-4"
              style={{ color: '#A8A6B8' }}
              {...(cmsPageId
                ? cmsField(cmsPageId, 'faq', 'eyebrow', 'text', 'FAQ Eyebrow')
                : {})}
            >
              {eyebrow}
            </span>
            <h2
              className="type-section-title text-white"
              {...(cmsPageId
                ? cmsField(cmsPageId, 'faq', 'heading', 'text', 'FAQ Heading')
                : {})}
            >
              {heading}
            </h2>
          </div>

          <FaqAccordion items={resolvedItems} idPrefix="service-faq" />
        </div>
      </div>
    </section>
  )
}
