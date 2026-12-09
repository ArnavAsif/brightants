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

  return (
    <section
      {...(cmsPageId ? cmsSection(cmsPageId, 'tools', 'Tools We Use') : {})}
      className="section bg-[#1a191c]"
    >
      <div className="container-site">
        <div className="rounded-2xl bg-[#201f23] border border-white/[0.07] px-6 py-12 md:px-12 md:py-16 shadow-[0_12px_40px_rgba(0,0,0,0.28)]">
          <div className="text-center mb-10 md:mb-14">
            <span
              className="type-label mb-3 block"
              style={{ color: '#A8A6B8' }}
              {...(cmsPageId ? cmsField(cmsPageId, 'tools', 'eyebrow', 'text', 'Section Eyebrow') : {})}
            >
              {eyebrow}
            </span>
            <h2
              className="type-section-title text-[#F0EFFF]"
              {...(cmsPageId ? cmsField(cmsPageId, 'tools', 'heading', 'text', 'Section Heading') : {})}
            >
              {heading}
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6 lg:gap-0 max-w-5xl mx-auto">
            {tools.map((tool, index) => {
              const n = index + 1
              const iconSrc = cms[`tools.tool${n}_icon`] || tool.icon
              const customLabel = cms[`tools.tool${n}_label`]
              return (
                <div
                  key={tool.name}
                  className="group relative flex items-center justify-center gap-4 lg:gap-5 px-3 lg:px-8 py-2"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={iconSrc}
                    alt={customLabel || tool.name}
                    width={64}
                    height={64}
                    className="w-11 h-11 md:w-14 md:h-14 lg:w-16 lg:h-16 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
                    {...(cmsPageId ? cmsField(cmsPageId, 'tools', `tool${n}_icon`, 'image', `Tool ${n} Icon`) : {})}
                  />
                  <p
                    className="font-heading font-semibold text-[15px] md:text-[18px] leading-[1.2] tracking-[-0.02em] text-[#F0EFFF]"
                    {...(cmsPageId ? cmsField(cmsPageId, 'tools', `tool${n}_label`, 'text', `Tool ${n} Name`) : {})}
                  >
                    {customLabel && customLabel !== tool.labelLines.join(' ')
                      ? customLabel
                      : tool.labelLines.map((line, lineIdx) => (
                          <span key={lineIdx} className="block">
                            {line}
                          </span>
                        ))}
                  </p>

                  {/* Vertical divider between tools on desktop */}
                  {index < tools.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 h-12 w-[2px] rounded-full bg-[#1A56C8]/65"
                    />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
