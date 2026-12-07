'use client'

const items = [
  'Web Design', 'Shopify Development', 'CRO Test Design', 'UX Research',
  'WordPress Development', 'Landing Pages', 'Design Systems', 'SaaS Product Design',
  'UI Design', 'White-label Delivery', 'Expert Retainers', 'Global Time Zones',
]

const reversedItems = [...items].reverse()

export default function Marquee() {
  return (
    <div
      className="relative overflow-hidden select-none"
      style={{ background: '#201f23', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Gradient fades */}
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, #201f23, transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, #201f23, transparent)' }} />

      {/* Row 1 — right to left */}
      <div className="marquee-wrapper py-3">
        {[0, 1, 2].map((copyIdx) => (
          <div key={copyIdx} className="marquee-track" aria-hidden={copyIdx > 0}>
            {items.map((item, i) => (
              <span key={`${copyIdx}-${i}`} className="inline-flex items-center">
                <span className="type-label text-[#5A5868] px-6">{item}</span>
                <span
                  className="inline-block flex-shrink-0 opacity-50"
                  style={{
                    width: 2,
                    height: 14,
                    background: i % 2 === 0
                      ? 'linear-gradient(to bottom, #1A56C8, #4A7DE8)'
                      : 'linear-gradient(to bottom, #E8231A, #F04840)',
                    transform: 'skewX(-12deg)',
                    borderRadius: 1,
                  }}
                />
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* Row 2 — left to right (opposite direction) */}
      <div className="marquee-wrapper py-3">
        {[0, 1, 2].map((copyIdx) => (
          <div key={copyIdx} className="marquee-track-reverse" aria-hidden={copyIdx > 0}>
            {reversedItems.map((item, i) => (
              <span key={`${copyIdx}-${i}`} className="inline-flex items-center">
                <span className="type-label text-[#5A5868] px-6">{item}</span>
                <span
                  className="inline-block flex-shrink-0 opacity-40"
                  style={{
                    width: 2,
                    height: 14,
                    background: i % 2 === 0
                      ? 'linear-gradient(to bottom, #E8231A, #F04840)'
                      : 'linear-gradient(to bottom, #1A56C8, #4A7DE8)',
                    transform: 'skewX(-12deg)',
                    borderRadius: 1,
                  }}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
