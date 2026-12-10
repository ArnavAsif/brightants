'use client'

import { motion } from 'framer-motion'
import type { ServiceTool } from '@/lib/services-data'
import type { AllowedCmsPage } from '@/lib/admin-api'
import { cmsField, cmsSection } from '@/lib/cms-attrs'

interface ToolsWeUseProps {
  tools: ServiceTool[]
  cmsPageId?: AllowedCmsPage
  cms?: Record<string, string>
}

export default function ToolsWeUse({ tools, cmsPageId, cms = {} }: ToolsWeUseProps) {
  const eyebrow = cms['tools.eyebrow'] || 'Our stack'
  const heading = cms['tools.heading'] || 'Tools We Use'
  const description =
    cms['tools.description'] ||
    'From pixel-perfect design to production-ready execution — we work fluently across the industry-standard tools powering this service.'

  const headingParts = heading.trim().split(/\s+/)
  const headingAccent = headingParts.length > 1 ? headingParts[headingParts.length - 1] : ''
  const headingPrefix =
    headingParts.length > 1 ? headingParts.slice(0, -1).join(' ') : heading

  return (
    <section
      {...(cmsPageId ? cmsSection(cmsPageId, 'tools', 'Tools We Use') : {})}
      className="section bg-[#1a191c] relative overflow-hidden"
    >
      {/* Subtle top border */}
      <div
        className="absolute top-0 inset-x-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent)',
        }}
        aria-hidden="true"
      />

      <div className="container-site">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span
            className="type-label block mb-4"
            {...(cmsPageId
              ? cmsField(cmsPageId, 'tools', 'eyebrow', 'text', 'Section Eyebrow')
              : {})}
          >
            {eyebrow}
          </span>
          <h2
            className="type-section-title text-white"
            {...(cmsPageId
              ? cmsField(cmsPageId, 'tools', 'heading', 'text', 'Section Heading')
              : {})}
          >
            {headingAccent ? (
              <>
                {headingPrefix}{' '}
                <span
                  style={{
                    background: 'linear-gradient(90deg, #1A56C8, #E8231A)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {headingAccent}
                </span>
              </>
            ) : (
              heading
            )}
          </h2>
          <p
            className="text-[#A8A6B8] type-lead mt-4 max-w-xl mx-auto"
            {...(cmsPageId
              ? cmsField(cmsPageId, 'tools', 'description', 'textarea', 'Section Description')
              : {})}
          >
            {description}
          </p>
        </motion.div>

        {/* Tool cards grid — matching homepage TrustedPartners */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {tools.map((tool, index) => {
            const n = index + 1
            const iconSrc = cms[`tools.tool${n}_icon`] || tool.icon
            const displayName = cms[`tools.tool${n}_label`] || tool.name
            const category = cms[`tools.tool${n}_category`] || tool.category

            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{
                  delay: index * 0.06,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative rounded-2xl border flex flex-col items-center justify-center py-7 px-4 sm:py-10 sm:px-6 cursor-default transition-all duration-400 overflow-hidden"
                style={{
                  background: '#201f23',
                  borderColor: 'rgba(255,255,255,0.07)',
                }}
              >
                {/* Hover bg tint — brand color radial */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 55%, ${tool.color}1C 0%, transparent 68%)`,
                  }}
                />

                {/* Top accent line on hover */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${tool.color}, transparent)`,
                  }}
                />

                {/* Tool icon */}
                <div className="relative mb-5 h-11 w-11 flex items-center justify-center transition-all duration-300 group-hover:scale-110 opacity-90 group-hover:opacity-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={iconSrc}
                    alt={displayName}
                    width={44}
                    height={44}
                    className="w-10 h-10 object-contain rounded-[8px]"
                    {...(cmsPageId
                      ? cmsField(cmsPageId, 'tools', `tool${n}_icon`, 'image', `Tool ${n} Icon`)
                      : {})}
                  />
                </div>

                {/* Name */}
                <p
                  className="relative font-heading font-bold text-white text-center leading-tight mb-1 text-[16px] sm:text-[18px]"
                  style={{ letterSpacing: '-0.01em' }}
                  {...(cmsPageId
                    ? cmsField(cmsPageId, 'tools', `tool${n}_label`, 'text', `Tool ${n} Name`)
                    : {})}
                >
                  {displayName}
                </p>

                {/* Category */}
                <p
                  className="relative text-center text-[12px] sm:text-[14px]"
                  style={{
                    color: '#828094',
                    fontFamily: 'var(--font-figtree)',
                    letterSpacing: '0.02em',
                  }}
                  {...(cmsPageId
                    ? cmsField(cmsPageId, 'tools', `tool${n}_category`, 'text', `Tool ${n} Category`)
                    : {})}
                >
                  {category}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
