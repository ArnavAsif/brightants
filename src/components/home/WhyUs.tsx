'use client'

import { motion } from 'framer-motion'
import { cmsField, cmsSection } from '@/lib/cms-attrs'

const defaultReasons = [
  { n: '01', title: 'Expert-level team', body: 'Every project is handled by experienced designers and developers — agency-tested, self-directed, and ready to deliver from day one.' },
  { n: '02', title: '24h turnaround', body: 'Most tasks delivered same or next business day. We work to your deadlines, not ours.' },
  { n: '03', title: 'White-label delivery', body: "Your brand, your credit. We work invisibly behind your agency — clients never know we're involved." },
  { n: '04', title: 'Fixed, clear pricing', body: 'Project-based or retainer. No surprise invoices, no scope creep, no awkward calls.' },
  { n: '05', title: 'Unlimited revisions', body: "We iterate until it's right. Your satisfaction is the only milestone that matters." },
  { n: '06', title: 'Scale up or down', body: 'Ramp from a single task to a full team overflow model in days — not months.' },
]

export default function WhyUs({ cms = {} }: { cms?: Record<string, string> }) {
  const eyebrow = cms['whyus.eyebrow'] || 'Why BrightAnts'
  const headingLine1 = cms['whyus.heading_line1'] || 'The agency'
  const headingLine2 = cms['whyus.heading_line2'] || 'behind agencies.'
  const subheading =
    cms['whyus.subheading'] ||
    "We understand exactly what agencies need — because we've built for the world's best. Reliable, quiet, and exceptional."

  const reasons = defaultReasons.map((r, idx) => {
    const n = idx + 1
    return {
      ...r,
      titleKey: `r${n}_title`,
      bodyKey: `r${n}_body`,
      title: cms[`whyus.r${n}_title`] || r.title,
      body: cms[`whyus.r${n}_body`] || r.body,
    }
  })

  return (
    <section
      {...cmsSection('home', 'whyus', 'Why BrightAnts')}
      className="section bg-[#201f23] relative overflow-hidden"
    >
      {/* Red glow bottom-left */}
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none opacity-[0.07]" style={{ background: 'radial-gradient(circle, #E8231A, transparent)' }} aria-hidden />

      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

          {/* Left sticky col */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <span
                className="type-label mb-4 block"
                {...cmsField('home', 'whyus', 'eyebrow', 'text', 'Section Eyebrow')}
              >
                {eyebrow}
              </span>
              <h2 className="type-section-title text-white mb-6">
                <span {...cmsField('home', 'whyus', 'heading_line1', 'text', 'Heading — Line 1')}>
                  {headingLine1}
                </span>
                <br />
                <span
                  style={{ background: 'linear-gradient(135deg, #1A56C8, #E8231A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
                  {...cmsField('home', 'whyus', 'heading_line2', 'text', 'Heading — Line 2')}
                >
                  {headingLine2}
                </span>
              </h2>
              <p
                className="text-[#A8A6B8] type-body"
                {...cmsField('home', 'whyus', 'subheading', 'textarea', 'Subheading')}
              >
                {subheading}
              </p>

              {/* Mini slash divider — logo motif */}
              <div className="flex items-center gap-3 mt-8">
                <div className="h-px flex-1 bg-gradient-to-r from-[#1A56C8]/40 to-transparent" />
                <div className="w-0.5 h-6 rounded-full" style={{ background: 'linear-gradient(to bottom, #1A56C8, #E8231A)', transform: 'skewX(-12deg)' }} />
                <div className="h-px w-8 bg-[#E8231A]/30" />
              </div>
            </motion.div>
          </div>

          {/* Right: reasons grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/[0.05] rounded-2xl overflow-hidden border border-white/[0.06]">
            {reasons.map((r, i) => (
              <motion.div
                key={r.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="bg-[#201f23] p-5 sm:p-7 group hover:bg-[#252329] transition-colors duration-300"
              >
                <div className="flex items-start gap-4">
                  <span className="text-[14px] font-bold font-heading tracking-widest flex-shrink-0 mt-1" style={{ background: i % 2 === 0 ? 'linear-gradient(135deg,#1A56C8,#4A7DE8)' : 'linear-gradient(135deg,#E8231A,#F04840)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                    {r.n}
                  </span>
                  <div>
                    <h3
                      className="type-card-title text-white mb-2"
                      {...cmsField('home', 'whyus', r.titleKey, 'text', `Reason ${r.n} — Title`)}
                    >
                      {r.title}
                    </h3>
                    <p
                      className="text-[#A8A6B8] type-body"
                      {...cmsField('home', 'whyus', r.bodyKey, 'textarea', `Reason ${r.n} — Body`)}
                    >
                      {r.body}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
