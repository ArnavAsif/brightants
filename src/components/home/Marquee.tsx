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
      className="w-full px-3 sm:px-5 lg:px-8 select-none"
    >
      {/* Full-width glass-pill marquee bar */}
      <div
        className="relative w-full overflow-hidden rounded-full"
        style={{
          padding: '24px 0',
          background:
            'linear-gradient(90deg, #1c2233 0%, #1d1c22 16%, #1d1c22 84%, #2a1c1f 100%) padding-box, linear-gradient(90deg, rgba(59,130,246,0.55) 0%, rgba(255,255,255,0.11) 22%, rgba(255,255,255,0.11) 78%, rgba(232,35,26,0.55) 100%) border-box',
          border: '1px solid transparent',
          backdropFilter: 'blur(12px)',
          boxShadow:
            '-16px 0 36px -18px rgba(26,86,200,0.45), 16px 0 36px -18px rgba(232,35,26,0.45), inset 0 1px 0 rgba(255,255,255,0.06)',
        }}
      >
        {/* Subtle left blue & right red top/bottom specular rim highlights */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-10 sm:left-20 h-px w-32 sm:w-48"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(74,144,255,0.9), transparent)',
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-12 sm:left-24 h-px w-28 sm:w-40"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(74,144,255,0.65), transparent)',
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-10 sm:right-20 h-px w-32 sm:w-48"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(240,68,60,0.85), transparent)',
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-12 sm:right-24 h-px w-28 sm:w-40"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(240,68,60,0.6), transparent)',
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
                gap: 'clamp(3.25rem, 6vw, 6rem)',
                paddingRight: 'clamp(3.25rem, 6vw, 6rem)',
                animationDuration: '32s',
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
    </div>
  )
}
