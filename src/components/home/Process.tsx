'use client'

import { motion } from 'framer-motion'
import { cmsField, cmsSection } from '@/lib/cms-attrs'

const defaultSteps = [
  { n: '01', title: 'Brief us', body: 'Drop us a message or fill the contact form. Tell us what you need, your deadline, and any references. No lengthy discovery calls needed.' },
  { n: '02', title: 'We scope & confirm', body: "instantly we confirm the brief, agree on timeline and pricing, and you're assigned a dedicated expert." },
  { n: '03', title: 'We deliver', body: 'Your work lands in your inbox — usually instantly. Figma files, dev-ready code, or whatever format you need.' },
  { n: '04', title: 'Refine & repeat', body: "Unlimited revisions until it's perfect. Then we're ready for your next task — many clients work with us every week." },
]

export default function Process({ cms = {} }: { cms?: Record<string, string> }) {
  const eyebrow = cms['process.eyebrow'] || 'How it works'
  const headingPrefix = cms['process.heading_prefix'] || 'From brief to'
  const headingAccent = cms['process.heading_accent'] || 'delivered'
  const headingSuffix = cms['process.heading_suffix'] || 'in 24h.'

  const steps = defaultSteps.map((s, idx) => {
    const n = idx + 1
    return {
      ...s,
      titleKey: `step${n}_title`,
      bodyKey: `step${n}_body`,
      title: cms[`process.step${n}_title`] || s.title,
      body: cms[`process.step${n}_body`] || s.body,
    }
  })

  return (
    <section
      {...cmsSection('home', 'process', 'How It Works')}
      className="section bg-[#1a191c] relative overflow-hidden"
    >
      {/* Blue glow centre */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px pointer-events-none opacity-10" style={{ background: 'linear-gradient(90deg, transparent, #1A56C8, #E8231A, transparent)' }} aria-hidden />

      <div className="container-site">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-12 md:mb-16">
          <span
            className="type-label mb-4 block"
            {...cmsField('home', 'process', 'eyebrow', 'text', 'Section Eyebrow')}
          >
            {eyebrow}
          </span>
          <h2 className="type-section-title text-white">
            <span {...cmsField('home', 'process', 'heading_prefix', 'text', 'Heading — Start')}>
              {headingPrefix}
            </span>{' '}
            <span
              style={{ background: 'linear-gradient(90deg, #1A56C8, #E8231A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
              {...cmsField('home', 'process', 'heading_accent', 'text', 'Heading — Gradient Word')}
            >
              {headingAccent}
            </span>{' '}
            <span {...cmsField('home', 'process', 'heading_suffix', 'text', 'Heading — End')}>
              {headingSuffix}
            </span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-8 left-8 right-8 h-px hidden lg:block" style={{ background: 'linear-gradient(90deg, #1A56C8, #4A7DE8, #E8231A)' }} aria-hidden />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative group"
              >
                {/* Step number circle */}
                <div className="relative mb-6">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center relative"
                    style={{
                      background: `linear-gradient(135deg, ${i < 2 ? '#0D2B6B, #1A56C8' : '#8B1410, #E8231A'})`,
                    }}
                  >
                    <span className="font-heading font-black text-white text-2xl">{s.n}</span>
                    {/* Glow */}
                    <div className="absolute inset-0 rounded-2xl blur-md opacity-40 -z-10" style={{ background: i < 2 ? '#1A56C8' : '#E8231A' }} />
                  </div>
                </div>

                <h3
                  className="type-card-title text-white mb-3"
                  {...cmsField('home', 'process', s.titleKey, 'text', `Step ${s.n} — Title`)}
                >
                  {s.title}
                </h3>
                <p
                  className="text-[#A8A6B8] type-body"
                  {...cmsField('home', 'process', s.bodyKey, 'textarea', `Step ${s.n} — Body`)}
                >
                  {s.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
