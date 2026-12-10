'use client'

import { useState } from 'react'

export interface FaqAccordionItem {
  id: string | number
  question: string
  answer: string
  questionCmsAttrs?: Record<string, string>
  answerCmsAttrs?: Record<string, string>
}

interface FaqAccordionProps {
  items: FaqAccordionItem[]
  idPrefix: string
}

export default function FaqAccordion({ items, idPrefix }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="space-y-0">
      {items.map((item, i) => {
        const isOpen = openIndex === i
        const buttonId = `${idPrefix}-button-${item.id}`
        const panelId = `${idPrefix}-panel-${item.id}`

        return (
          <div
            key={item.id}
            style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="w-full text-left py-5 flex items-center justify-between gap-4 group"
              style={{ fontFamily: 'var(--font-figtree)' }}
            >
              <span
                className="font-semibold text-white group-hover:text-[#8AAFF0] transition-colors duration-200 text-[16px] sm:text-[18px]"
                {...(item.questionCmsAttrs ?? {})}
              >
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className="flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center text-lg font-light transition-all duration-300"
                style={{
                  borderColor: isOpen
                    ? 'rgba(26,86,200,0.5)'
                    : 'rgba(255,255,255,0.12)',
                  background: isOpen ? 'rgba(26,86,200,0.1)' : 'transparent',
                  color: isOpen ? '#8AAFF0' : '#6A6878',
                  transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                }}
              >
                +
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isOpen
                  ? 'grid-rows-[1fr] opacity-100'
                  : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p
                  className={`text-[#A8A6B8] type-body pb-5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen ? 'translate-y-0' : '-translate-y-1.5'
                  }`}
                  {...(item.answerCmsAttrs ?? {})}
                >
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
