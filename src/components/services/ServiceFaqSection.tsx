'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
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
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const eyebrow = cms['faq.eyebrow'] || 'Frequently asked questions'
  const customHeading = cms['faq.heading']
  const defaultHeading = `${serviceTitle} FAQs`
  const subtitle =
    cms['faq.subtitle'] ||
    `Quick answers to the most common questions about our ${serviceTitle.toLowerCase()} process, deliverables, and turnaround.`

  const resolvedItems = items.map((faq, idx) => {
    const n = idx + 1
    return {
      n,
      question: cms[`faq.faq${n}_q`] || faq.question,
      answer: cms[`faq.faq${n}_a`] || faq.answer,
    }
  })

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  return (
    <section
      {...(cmsPageId ? cmsSection(cmsPageId, 'faq', 'Service FAQs') : {})}
      className="section bg-[#201f23] border-t border-white/[0.06] relative overflow-hidden"
    >
      {/* Subtle brand glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-16 w-[380px] h-[380px] rounded-full opacity-50"
        style={{
          background:
            'radial-gradient(circle, rgba(26,86,200,0.12) 0%, transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-16 w-[380px] h-[380px] rounded-full opacity-50"
        style={{
          background:
            'radial-gradient(circle, rgba(232,35,26,0.1) 0%, transparent 70%)',
        }}
      />

      <div className="container-site relative">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10 md:mb-14">
            <span
              className="type-label mb-3 block"
              style={{ color: '#A8A6B8' }}
              {...(cmsPageId ? cmsField(cmsPageId, 'faq', 'eyebrow', 'text', 'FAQ Eyebrow') : {})}
            >
              {eyebrow}
            </span>
            <h2
              className="type-section-title text-[#F0EFFF] mb-4"
              {...(cmsPageId ? cmsField(cmsPageId, 'faq', 'heading', 'text', 'FAQ Heading') : {})}
            >
              {customHeading && customHeading !== defaultHeading ? (
                customHeading
              ) : (
                <>
                  {serviceTitle} <span className="text-grad-br">FAQs</span>
                </>
              )}
            </h2>
            <p
              className="type-body text-[#A8A6B8] max-w-xl mx-auto"
              {...(cmsPageId ? cmsField(cmsPageId, 'faq', 'subtitle', 'textarea', 'FAQ Subtitle') : {})}
            >
              {subtitle}
            </p>
          </div>

          {/* Avista-style Rounded Dark Card Accordion */}
          <div className="flex flex-col gap-3">
            {resolvedItems.map((faq, index) => {
              const isOpen = openIndex === index
              const panelId = `service-faq-panel-${index}`
              const buttonId = `service-faq-button-${index}`

              return (
                <div
                  key={faq.question}
                  className={`rounded-[20px] bg-[#1a191c] transition-all duration-300 overflow-hidden border ${
                    isOpen
                      ? 'border-white/[0.14] shadow-[0_14px_40px_rgba(0,0,0,0.32)]'
                      : 'border-white/[0.06] hover:border-white/[0.11]'
                  }`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(index)}
                    className={`w-full flex items-center justify-between gap-4 px-5 py-5 sm:px-7 sm:py-6 text-left transition-colors duration-300 ${
                      isOpen ? 'border-b border-white/[0.09]' : ''
                    }`}
                  >
                    <span
                      className="font-heading font-semibold text-[17px] sm:text-[20px] leading-[1.35] tracking-[-0.015em] text-[#F0EFFF]"
                      {...(cmsPageId ? cmsField(cmsPageId, 'faq', `faq${faq.n}_q`, 'text', `Question ${faq.n}`) : {})}
                    >
                      {faq.question}
                    </span>

                    {/* Circular 38px + / x indicator */}
                    <span
                      aria-hidden="true"
                      className="w-[38px] h-[38px] rounded-full shrink-0 flex items-center justify-center transition-all duration-300"
                      style={
                        isOpen
                          ? {
                              background:
                                'linear-gradient(135deg, #1A56C8 0%, #E8231A 100%)',
                              boxShadow: '0 4px 16px rgba(232, 35, 26, 0.35)',
                            }
                          : {
                              backgroundColor: '#2c2a32',
                            }
                      }
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className={`text-white transition-transform duration-300 ${
                          isOpen ? 'rotate-45' : 'rotate-0'
                        }`}
                      >
                        <path
                          d="M8 3V13M3 8H13"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.32,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p
                          className="px-5 pt-5 pb-6 sm:px-7 sm:pt-6 sm:pb-7 text-[15px] sm:text-[16px] leading-[1.7] text-[#A8A6B8]"
                          {...(cmsPageId ? cmsField(cmsPageId, 'faq', `faq${faq.n}_a`, 'textarea', `Answer ${faq.n}`) : {})}
                        >
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
