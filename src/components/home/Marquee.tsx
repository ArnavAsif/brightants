'use client'

const items = [
  'Web Design', 'Shopify Development', 'CRO Test Design', 'UX Research',
  'WordPress Development', 'Landing Pages', 'Design Systems', 'SaaS Product Design',
  'UI Design', 'White-label Delivery', 'Expert Retainers', 'Global Time Zones',
]

// Enough copies so the loop is seamless
const repeated = [...items, ...items, ...items, ...items, ...items]

export default function Marquee() {
  return (
    <div
      className="relative overflow-hidden select-none"
      style={{ background: '#201f23', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Gradient fades */}
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, #201f23, transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, #201f23, transparent)' }} />

      {/* Row 1 — left to right */}
      <div className="flex whitespace-nowrap py-3" style={{ animation: 'marquee 55s linear infinite' }}>
        {repeated.map((item, i) => (
          <span key={i} className="inline-flex items-center">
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

      {/* Row 2 — right to left (opposite direction) */}
      <div className="flex whitespace-nowrap py-3" style={{ animation: 'marquee 55s linear infinite reverse' }}>
        {[...repeated].reverse().map((item, i) => (
          <span key={i} className="inline-flex items-center">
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
    </div>
  )
}
