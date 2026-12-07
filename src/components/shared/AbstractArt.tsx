'use client'

import { motion } from 'framer-motion'

/* ─── 1. HeroAbstract ─────────────────────────────────────── */
export function HeroAbstract() {
  return (
    <svg
      viewBox="0 0 500 600"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        {/* Radial gradients for blobs */}
        <radialGradient id="grad-purple" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="grad-lime" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E8231A" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#E8231A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="grad-blue" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="grad-pink" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#EC4899" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#EC4899" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="card-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2f2d35" />
          <stop offset="100%" stopColor="#222026" />
        </linearGradient>
        <linearGradient id="bar1-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1A56C8" />
          <stop offset="100%" stopColor="#1A56C8" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="bar2-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="bar3-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.3" />
        </linearGradient>
        <filter id="blur-heavy">
          <feGaussianBlur stdDeviation="40" />
        </filter>
        <filter id="blur-mid">
          <feGaussianBlur stdDeviation="20" />
        </filter>
        <clipPath id="card-clip">
          <rect x="60" y="160" width="380" height="280" rx="16" />
        </clipPath>
      </defs>

      {/* Background blobs */}
      <circle cx="350" cy="120" r="200" fill="url(#grad-purple)" filter="url(#blur-heavy)" />
      <circle cx="120" cy="400" r="180" fill="url(#grad-blue)" filter="url(#blur-heavy)" />
      <circle cx="400" cy="480" r="150" fill="url(#grad-lime)" filter="url(#blur-heavy)" />
      <circle cx="80" cy="100" r="120" fill="url(#grad-pink)" filter="url(#blur-heavy)" />

      {/* Grid lines */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
        <line
          key={`v${i}`}
          x1={i * 50}
          y1={0}
          x2={i * 50}
          y2={600}
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
        />
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
        <line
          key={`h${i}`}
          x1={0}
          y1={i * 50}
          x2={500}
          y2={i * 50}
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
        />
      ))}

      {/* Floating dashboard card */}
      <rect x="60" y="160" width="380" height="280" rx="16" fill="url(#card-grad)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <g clipPath="url(#card-clip)">
        {/* Card header */}
        <rect x="60" y="160" width="380" height="50" fill="rgba(255,255,255,0.04)" />
        <circle cx="88" cy="185" r="8" fill="#E8231A" fillOpacity="0.8" />
        <rect x="104" y="179" width="80" height="6" rx="3" fill="rgba(255,255,255,0.2)" />
        <rect x="104" y="190" width="50" height="4" rx="2" fill="rgba(255,255,255,0.1)" />

        {/* Metric cards row */}
        <rect x="76" y="228" width="100" height="64" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
        <rect x="190" y="228" width="100" height="64" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
        <rect x="304" y="228" width="100" height="64" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />

        {/* Metric values */}
        <rect x="86" y="238" width="36" height="10" rx="2" fill="#1A56C8" fillOpacity="0.7" />
        <rect x="86" y="254" width="70" height="5" rx="2" fill="rgba(255,255,255,0.12)" />
        <rect x="86" y="265" width="50" height="4" rx="2" fill="rgba(255,255,255,0.07)" />

        <rect x="200" y="238" width="36" height="10" rx="2" fill="#8B5CF6" fillOpacity="0.7" />
        <rect x="200" y="254" width="70" height="5" rx="2" fill="rgba(255,255,255,0.12)" />
        <rect x="200" y="265" width="50" height="4" rx="2" fill="rgba(255,255,255,0.07)" />

        <rect x="314" y="238" width="36" height="10" rx="2" fill="#3B82F6" fillOpacity="0.7" />
        <rect x="314" y="254" width="70" height="5" rx="2" fill="rgba(255,255,255,0.12)" />
        <rect x="314" y="265" width="50" height="4" rx="2" fill="rgba(255,255,255,0.07)" />

        {/* Chart area */}
        <rect x="76" y="308" width="328" height="100" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        {/* Chart bars */}
        <rect x="96" y="368" width="18" height="28" rx="2" fill="url(#bar1-grad)" />
        <rect x="124" y="355" width="18" height="41" rx="2" fill="url(#bar1-grad)" />
        <rect x="152" y="340" width="18" height="56" rx="2" fill="url(#bar1-grad)" />
        <rect x="180" y="348" width="18" height="48" rx="2" fill="url(#bar2-grad)" />
        <rect x="208" y="332" width="18" height="64" rx="2" fill="url(#bar2-grad)" />
        <rect x="236" y="320" width="18" height="76" rx="2" fill="url(#bar3-grad)" />
        <rect x="264" y="335" width="18" height="61" rx="2" fill="url(#bar3-grad)" />
        <rect x="292" y="315" width="18" height="81" rx="2" fill="url(#bar1-grad)" />
        <rect x="320" y="325" width="18" height="71" rx="2" fill="url(#bar2-grad)" />
        <rect x="348" y="310" width="18" height="86" rx="2" fill="url(#bar1-grad)" />

        {/* Chart line */}
        <polyline
          points="105,375 133,362 161,347 189,354 217,338 245,326 273,341 301,320 329,330 357,316"
          fill="none"
          stroke="#E8231A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.6"
        />
      </g>

      {/* Floating decorative elements */}
      <circle cx="440" cy="120" r="12" fill="rgba(26,86,200,0.15)" stroke="rgba(26,86,200,0.3)" strokeWidth="1" />
      <circle cx="450" cy="115" r="5" fill="rgba(26,86,200,0.4)" />
      <rect x="20" y="520" width="40" height="40" rx="8" fill="rgba(139,92,246,0.15)" stroke="rgba(139,92,246,0.3)" strokeWidth="1" transform="rotate(15 20 520)" />
      <circle cx="480" cy="350" r="20" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="3 3" />
    </svg>
  )
}

/* ─── 2. WorkAbstract ─────────────────────────────────────── */
export function WorkAbstract() {
  return (
    <svg
      viewBox="0 0 600 400"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wave1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#E8231A" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="wave2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#EC4899" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="wave3" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1A56C8" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.3" />
        </linearGradient>
        <filter id="blur-work">
          <feGaussianBlur stdDeviation="30" />
        </filter>
      </defs>

      {/* Background glows */}
      <ellipse cx="150" cy="200" rx="200" ry="150" fill="#8B5CF6" fillOpacity="0.15" filter="url(#blur-work)" />
      <ellipse cx="450" cy="200" rx="200" ry="150" fill="#E8231A" fillOpacity="0.1" filter="url(#blur-work)" />
      <ellipse cx="300" cy="350" rx="250" ry="100" fill="#3B82F6" fillOpacity="0.15" filter="url(#blur-work)" />

      {/* Wave paths */}
      <path d="M 0 250 Q 100 180 200 220 Q 300 260 400 190 Q 500 120 600 160 L 600 400 L 0 400 Z" fill="url(#wave1)" opacity="0.4" />
      <path d="M 0 300 Q 150 240 300 270 Q 450 300 600 240 L 600 400 L 0 400 Z" fill="url(#wave2)" opacity="0.3" />
      <path d="M 0 350 Q 200 310 400 340 Q 500 360 600 320 L 600 400 L 0 400 Z" fill="url(#wave3)" opacity="0.5" />

      {/* Grid */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <line key={`wv${i}`} x1={i * 100} y1={0} x2={i * 100} y2={400} stroke="rgba(255,255,255,0.035)" strokeWidth="1" />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={`wh${i}`} x1={0} y1={i * 100} x2={600} y2={i * 100} stroke="rgba(255,255,255,0.035)" strokeWidth="1" />
      ))}

      {/* Decorative circles */}
      <circle cx="80" cy="80" r="30" fill="none" stroke="rgba(26,86,200,0.25)" strokeWidth="1.5" />
      <circle cx="80" cy="80" r="15" fill="rgba(26,86,200,0.12)" />
      <circle cx="520" cy="80" r="20" fill="none" stroke="rgba(139,92,246,0.3)" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="520" cy="80" r="8" fill="rgba(139,92,246,0.2)" />

      {/* Floating dots */}
      {[
        [100, 150], [200, 80], [400, 60], [500, 180], [300, 120], [450, 300],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="rgba(26,86,200,0.5)" />
      ))}
    </svg>
  )
}

/* ─── 3. PortfolioThumb ───────────────────────────────────── */
export function PortfolioThumb({ colors, index }: { colors: string[]; index: number }) {
  const id = `pt-${index}`
  const [c1, c2] = colors

  return (
    <svg
      viewBox="0 0 640 360"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="30%" cy="30%" r="60%">
          <stop offset="0%" stopColor={c1} stopOpacity="0.4" />
          <stop offset="100%" stopColor={c2} stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-blur`}>
          <feGaussianBlur stdDeviation="25" />
        </filter>
      </defs>

      {/* Base dark bg */}
      <rect width="640" height="360" fill="#1a191c" />

      {/* Gradient blob */}
      <ellipse cx="220" cy="180" rx="280" ry="220" fill={`url(#${id}-grad)`} opacity="0.2" filter={`url(#${id}-blur)`} />
      <circle cx="450" cy="120" r="180" fill={`url(#${id}-glow)`} filter={`url(#${id}-blur)`} />

      {/* Geometric pattern */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <line key={`tg${i}`} x1={i * 80} y1={0} x2={i * 80} y2={360} stroke={c1} strokeWidth="0.5" strokeOpacity="0.08" />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={`th${i}`} x1={0} y1={i * 72} x2={640} y2={i * 72} stroke={c2} strokeWidth="0.5" strokeOpacity="0.08" />
      ))}

      {/* Decorative shapes */}
      <circle cx="100" cy="280" r="60" fill="none" stroke={c1} strokeWidth="1" strokeOpacity="0.2" />
      <circle cx="100" cy="280" r="30" fill={c1} fillOpacity="0.08" />
      <rect x="480" y="240" width="80" height="80" rx="12" fill="none" stroke={c2} strokeWidth="1" strokeOpacity="0.2" transform={`rotate(${15 + index * 5} 520 280)`} />

      {/* Corner accents */}
      <line x1="0" y1="0" x2="80" y2="0" stroke={c1} strokeWidth="2" strokeOpacity="0.5" />
      <line x1="0" y1="0" x2="0" y2="80" stroke={c1} strokeWidth="2" strokeOpacity="0.5" />
      <line x1="640" y1="360" x2="560" y2="360" stroke={c2} strokeWidth="2" strokeOpacity="0.5" />
      <line x1="640" y1="360" x2="640" y2="280" stroke={c2} strokeWidth="2" strokeOpacity="0.5" />

      {/* Diagonal accent */}
      <line x1="0" y1="360" x2="640" y2="0" stroke={c1} strokeWidth="0.5" strokeOpacity="0.06" />
    </svg>
  )
}

/* ─── 4. FloatingElements ─────────────────────────────────── */
export function FloatingElements({ className = '' }: { className?: string }) {
  const shapes = [
    { type: 'circle', x: '10%', y: '20%', size: 80, color: 'rgba(139,92,246,0.12)', delay: 0 },
    { type: 'square', x: '80%', y: '15%', size: 50, color: 'rgba(26,86,200,0.1)', delay: 1.5 },
    { type: 'circle', x: '90%', y: '60%', size: 120, color: 'rgba(59,130,246,0.1)', delay: 0.8 },
    { type: 'square', x: '5%', y: '70%', size: 40, color: 'rgba(236,72,153,0.1)', delay: 2 },
    { type: 'circle', x: '50%', y: '85%', size: 60, color: 'rgba(139,92,246,0.08)', delay: 0.4 },
    { type: 'triangle', x: '70%', y: '40%', size: 30, color: 'rgba(232,35,26,0.12)', delay: 1.2 },
  ]

  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: shape.x, top: shape.y }}
          animate={{
            y: [0, -20, 0],
            rotate: shape.type === 'square' ? [0, 10, 0] : [0, 5, 0],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 5 + i * 0.7,
            repeat: Infinity,
            delay: shape.delay,
            ease: 'easeInOut',
          }}
        >
          {shape.type === 'circle' && (
            <div
              style={{
                width: shape.size,
                height: shape.size,
                borderRadius: '50%',
                background: shape.color,
                border: `1px solid ${shape.color.replace('0.', '0.3')}`,
              }}
            />
          )}
          {shape.type === 'square' && (
            <div
              style={{
                width: shape.size,
                height: shape.size,
                borderRadius: '4px',
                background: shape.color,
                border: `1px solid ${shape.color.replace('0.', '0.3')}`,
              }}
            />
          )}
          {shape.type === 'triangle' && (
            <svg width={shape.size * 2} height={shape.size * 1.8} viewBox="0 0 60 52">
              <polygon
                points="30,2 58,50 2,50"
                fill={shape.color}
                stroke={shape.color.replace('0.12', '0.4')}
                strokeWidth="1"
              />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  )
}
