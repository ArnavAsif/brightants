'use client'

import {
  FigmaIcon,
  ReactIcon,
  NextjsIcon,
  TailwindIcon,
  WordPressIcon,
  ShopifyIcon,
  WebflowIcon,
  TypeScriptIcon,
  AdobeCCIcon,
  FramerIcon,
} from '@/components/shared/BrandIcons'

const brandLogos = [
  { name: 'Figma', icon: <FigmaIcon size={36} /> },
  { name: 'React', icon: <ReactIcon size={38} /> },
  { name: 'Next.js', icon: <NextjsIcon size={36} /> },
  { name: 'Tailwind CSS', icon: <TailwindIcon size={40} /> },
  { name: 'WordPress', icon: <WordPressIcon size={36} /> },
  { name: 'Shopify', icon: <ShopifyIcon size={36} /> },
  { name: 'Webflow', icon: <WebflowIcon size={40} /> },
  { name: 'TypeScript', icon: <TypeScriptIcon size={34} /> },
  { name: 'Adobe CC', icon: <AdobeCCIcon size={36} /> },
  { name: 'Framer', icon: <FramerIcon size={34} /> },
]

export default function Marquee() {
  return (
    <div
      aria-label="Platforms and technologies"
      className="relative w-full overflow-hidden select-none"
      style={{
        padding: '24px 0',
        backgroundColor: 'rgba(255, 255, 255, 0.015)',
        backdropFilter: 'blur(6px)',
      }}
    >
      {/* Crisp 1px blue-to-red top & bottom borders — zero glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, rgba(26,86,200,0.7) 0%, rgba(255,255,255,0.10) 25%, rgba(255,255,255,0.10) 75%, rgba(232,35,26,0.7) 100%)',
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, rgba(26,86,200,0.55) 0%, rgba(255,255,255,0.08) 25%, rgba(255,255,255,0.08) 75%, rgba(232,35,26,0.55) 100%)',
        }}
      />

      {/* Edge-masked smooth infinite icon marquee */}
      <div
        className="marquee-wrapper"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%)',
          maskImage:
            'linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%)',
        }}
      >
        {[0, 1, 2].map((copyIdx) => (
          <div
            key={copyIdx}
            className="marquee-track"
            style={{
              gap: 'clamp(2.75rem, 4.8vw, 4.75rem)',
              paddingRight: 'clamp(2.75rem, 4.8vw, 4.75rem)',
              animationDuration: '31s',
            }}
            aria-hidden={copyIdx > 0}
          >
            {brandLogos.map((brand) => (
              <div
                key={`${copyIdx}-${brand.name}`}
                title={brand.name}
                className="inline-flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:scale-115 opacity-95 hover:opacity-100"
                style={{ height: '42px', minWidth: '42px' }}
              >
                {brand.icon}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
