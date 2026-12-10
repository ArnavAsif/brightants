import Link from 'next/link'

interface BottomCtaSectionProps {
  badge?: string
  heading: string
  subtitle?: string
  buttonText: string
  buttonHref?: string
  replyNote?: string
  showTrustRow?: boolean
  boxed?: boolean
  seamlessTop?: boolean
  surface?: 'base' | 'surface'
  sectionCmsAttrs?: Record<string, string>
  badgeCmsAttrs?: Record<string, string>
  headingCmsAttrs?: Record<string, string>
  subtitleCmsAttrs?: Record<string, string>
  buttonCmsAttrs?: Record<string, string>
  replyNoteCmsAttrs?: Record<string, string>
}

export default function BottomCtaSection({
  badge = "Let's Collaborate",
  heading,
  subtitle,
  buttonText,
  buttonHref = '/contact',
  replyNote = 'Usually reply within 24 hours',
  showTrustRow = true,
  boxed = true,
  seamlessTop = false,
  surface = 'surface',
  sectionCmsAttrs,
  badgeCmsAttrs,
  headingCmsAttrs,
  subtitleCmsAttrs,
  buttonCmsAttrs,
  replyNoteCmsAttrs,
}: BottomCtaSectionProps) {
  const words = heading.trim().split(/\s+/)
  const headingAccent = words.length > 1 ? words[words.length - 1] : ''
  const headingPrefix = words.length > 1 ? words.slice(0, -1).join(' ') : heading
  const isExternal = /^https?:\/\//i.test(buttonHref)

  const isSurface = surface === 'surface'
  const sectionBg = boxed ? '#1a191c' : isSurface ? '#201f23' : '#1a191c'
  const badgeBg = boxed || isSurface ? 'rgba(26,25,28,0.65)' : 'rgba(32,31,35,0.85)'
  const cardFill =
    boxed || isSurface
      ? 'linear-gradient(125deg, #1c1f2b 0%, #1a191c 28%, #1a191c 72%, #251a1d 100%)'
      : 'linear-gradient(125deg, #212432 0%, #201f23 28%, #201f23 72%, #2a1f23 100%)'
  const lockHoleColor = boxed || isSurface ? '#1a191c' : '#201f23'

  const gridContent = (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column — Pill Badge, Bold Display Heading & Lead */}
          <div className="lg:col-span-7 text-left">
            {/* Brand Slash Pill Badge */}
            <div
              className="inline-flex items-center rounded-full"
              style={{
                gap: '10px',
                padding: '8px 18px',
                marginBottom: '26px',
                border: '1px solid rgba(255,255,255,0.12)',
                backgroundColor: badgeBg,
              }}
            >
              <span
                className="inline-flex items-center"
                style={{ gap: '3.5px' }}
                aria-hidden="true"
              >
                <span
                  className="inline-block rounded-full"
                  style={{
                    width: '2.5px',
                    height: '14px',
                    backgroundColor: '#1A56C8',
                    transform: 'skewX(-16deg)',
                  }}
                />
                <span
                  className="inline-block rounded-full"
                  style={{
                    width: '2.5px',
                    height: '14px',
                    backgroundColor: '#4A7DE8',
                    transform: 'skewX(-16deg)',
                  }}
                />
                <span
                  className="inline-block rounded-full"
                  style={{
                    width: '2.5px',
                    height: '14px',
                    backgroundColor: '#E8231A',
                    transform: 'skewX(-16deg)',
                  }}
                />
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-figtree), system-ui, sans-serif',
                  fontSize: '14px',
                  fontWeight: 500,
                  color: '#F0EFFF',
                  letterSpacing: '-0.01em',
                }}
                {...(badgeCmsAttrs ?? {})}
              >
                {badge}
              </span>
            </div>

            {/* Display Heading */}
            <h2
              className="text-white"
              style={{
                fontFamily: 'var(--font-figtree), system-ui, sans-serif',
                fontSize: 'clamp(2.35rem, 4.6vw, 4rem)',
                fontWeight: 800,
                lineHeight: 1.06,
                letterSpacing: '-0.035em',
                marginBottom: subtitle ? '22px' : '0px',
                maxWidth: '580px',
              }}
              {...(headingCmsAttrs ?? {})}
            >
              {headingAccent ? (
                <>
                  {headingPrefix}{' '}
                  <span
                    style={{
                      background:
                        'linear-gradient(90deg, #1E6BFF 0%, #7C5CFF 48%, #F0283C 100%)',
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

            {/* Lead Copy */}
            {subtitle && (
              <p
                className="text-[#A8A6B8]"
                style={{
                  fontSize: 'clamp(1rem, 1.25vw, 1.125rem)',
                  lineHeight: 1.65,
                  maxWidth: '480px',
                }}
                {...(subtitleCmsAttrs ?? {})}
              >
                {subtitle}
              </p>
            )}
          </div>

          {/* Right Column — Full Trust Card on Pricing, Clean Pill CTA elsewhere */}
          <div className="lg:col-span-5 flex lg:justify-end">
            {showTrustRow ? (
              <div
                className="w-full"
                style={{
                  maxWidth: '460px',
                  borderRadius: '24px',
                  padding: '32px 32px 26px',
                  background: `${cardFill} padding-box, linear-gradient(120deg, #2563EB 0%, rgba(160,158,185,0.22) 50%, #E8231A 100%) border-box`,
                  border: '1.5px solid transparent',
                  boxShadow:
                    '-8px 0 26px -16px rgba(26,86,200,0.4), 8px 0 26px -16px rgba(232,35,26,0.4), 0 18px 44px rgba(0,0,0,0.38)',
                }}
              >
                {/* Pill Gradient Primary CTA */}
                {isExternal ? (
                  <a
                    href={buttonHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative flex w-full items-center justify-center rounded-full text-white overflow-hidden group transition-transform duration-300"
                    style={{
                      padding: '16px 28px',
                      fontFamily: 'var(--font-figtree), system-ui, sans-serif',
                      fontSize: '17px',
                      fontWeight: 600,
                      letterSpacing: '-0.01em',
                    }}
                  >
                    <span
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(90deg, #0F6BFF 0%, #2457D6 35%, #E8231A 100%)',
                      }}
                    />
                    <span
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background:
                          'linear-gradient(90deg, #E8231A 0%, #2457D6 65%, #0F6BFF 100%)',
                      }}
                    />
                    <span className="relative" {...(buttonCmsAttrs ?? {})}>
                      {buttonText}
                    </span>
                  </a>
                ) : (
                  <Link
                    href={buttonHref}
                    className="relative flex w-full items-center justify-center rounded-full text-white overflow-hidden group transition-transform duration-300"
                    style={{
                      padding: '16px 28px',
                      fontFamily: 'var(--font-figtree), system-ui, sans-serif',
                      fontSize: '17px',
                      fontWeight: 600,
                      letterSpacing: '-0.01em',
                    }}
                  >
                    <span
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(90deg, #0F6BFF 0%, #2457D6 35%, #E8231A 100%)',
                      }}
                    />
                    <span
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background:
                          'linear-gradient(90deg, #E8231A 0%, #2457D6 65%, #0F6BFF 100%)',
                      }}
                    />
                    <span className="relative" {...(buttonCmsAttrs ?? {})}>
                      {buttonText}
                    </span>
                  </Link>
                )}

                {/* Divider */}
                <div
                  style={{
                    height: '1px',
                    width: '100%',
                    backgroundColor: 'rgba(255,255,255,0.08)',
                    marginTop: '28px',
                    marginBottom: '24px',
                  }}
                />

                {/* 3-Column Trust Row */}
                <div className="grid grid-cols-3 text-center">
                  {/* Instant Response */}
                  <div
                    className="flex flex-col items-center"
                    style={{
                      gap: '10px',
                      padding: '2px 8px',
                      borderRight: '1px solid rgba(255,255,255,0.09)',
                    }}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      style={{ color: '#2F80FF' }}
                    >
                      <path
                        d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z"
                        fill="currentColor"
                      />
                    </svg>
                    <span
                      style={{
                        fontSize: '13px',
                        fontWeight: 500,
                        lineHeight: 1.35,
                        color: '#E2E0EE',
                      }}
                    >
                      Instant
                      <span className="block">Response</span>
                    </span>
                  </div>

                  {/* NDA Available */}
                  <div
                    className="flex flex-col items-center"
                    style={{
                      gap: '10px',
                      padding: '2px 8px',
                      borderRight: '1px solid rgba(255,255,255,0.09)',
                    }}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      style={{ color: '#F0EFFF' }}
                    >
                      <path
                        d="M7 10V7.5C7 4.74 9.24 2.5 12 2.5C14.76 2.5 17 4.74 17 7.5V10"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <rect
                        x="5"
                        y="10"
                        width="14"
                        height="11"
                        rx="2.5"
                        fill="currentColor"
                      />
                      <circle cx="12" cy="15.2" r="1.35" fill={lockHoleColor} />
                      <path
                        d="M12 16.2V18"
                        stroke={lockHoleColor}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span
                      style={{
                        fontSize: '13px',
                        fontWeight: 500,
                        lineHeight: 1.35,
                        color: '#E2E0EE',
                      }}
                    >
                      NDA
                      <span className="block">Available</span>
                    </span>
                  </div>

                  {/* Flexible Engagement */}
                  <div
                    className="flex flex-col items-center"
                    style={{
                      gap: '10px',
                      padding: '2px 8px',
                    }}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      style={{ color: '#F03E3E' }}
                    >
                      <path
                        d="M20 11A8 8 0 0 0 6.34 5.34L4 7.5"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M4 3.5V7.5H8"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M4 13A8 8 0 0 0 17.66 18.66L20 16.5"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M20 20.5V16.5H16"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span
                      style={{
                        fontSize: '13px',
                        fontWeight: 500,
                        lineHeight: 1.35,
                        color: '#E2E0EE',
                      }}
                    >
                      Flexible
                      <span className="block">Engagement</span>
                    </span>
                  </div>
                </div>

                {/* Footer Reply Note */}
                {replyNote && (
                  <div
                    className="flex items-center justify-center"
                    style={{
                      marginTop: '24px',
                      gap: '8px',
                      fontSize: '13px',
                      color: '#9A98AA',
                    }}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className="flex-shrink-0"
                      style={{ color: '#B4B2C4' }}
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="9"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                      <path
                        d="M12 7.5V12L15 13.8"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span {...(replyNoteCmsAttrs ?? {})}>{replyNote}</span>
                  </div>
                )}
              </div>
            ) : isExternal ? (
              <a
                href={buttonHref}
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex items-center justify-center rounded-full text-white overflow-hidden group transition-transform duration-300"
                style={{
                  padding: '17px 38px',
                  fontFamily: 'var(--font-figtree), system-ui, sans-serif',
                  fontSize: '17px',
                  fontWeight: 600,
                  letterSpacing: '-0.01em',
                }}
              >
                <span
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(90deg, #0F6BFF 0%, #2457D6 35%, #E8231A 100%)',
                  }}
                />
                <span
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      'linear-gradient(90deg, #E8231A 0%, #2457D6 65%, #0F6BFF 100%)',
                  }}
                />
                <span className="relative" {...(buttonCmsAttrs ?? {})}>
                  {buttonText}
                </span>
              </a>
            ) : (
              <Link
                href={buttonHref}
                className="relative inline-flex items-center justify-center rounded-full text-white overflow-hidden group transition-transform duration-300"
                style={{
                  padding: '17px 38px',
                  fontFamily: 'var(--font-figtree), system-ui, sans-serif',
                  fontSize: '17px',
                  fontWeight: 600,
                  letterSpacing: '-0.01em',
                }}
              >
                <span
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(90deg, #0F6BFF 0%, #2457D6 35%, #E8231A 100%)',
                  }}
                />
                <span
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      'linear-gradient(90deg, #E8231A 0%, #2457D6 65%, #0F6BFF 100%)',
                  }}
                />
                <span className="relative" {...(buttonCmsAttrs ?? {})}>
                  {buttonText}
                </span>
              </Link>
            )}
          </div>
        </div>
  )

  return (
    <section
      {...(sectionCmsAttrs ?? {})}
      className="relative"
      style={{
        backgroundColor: sectionBg,
        borderTop: boxed && seamlessTop ? 'none' : '1px solid rgba(255,255,255,0.06)',
        paddingTop:
          boxed && seamlessTop
            ? 'clamp(1.25rem, 2.5vw, 2.25rem)'
            : boxed
              ? 'clamp(3.5rem, 6vw, 5.5rem)'
              : 'clamp(3.25rem, 6vw, 5.3rem)',
        paddingBottom: boxed ? 'clamp(3.5rem, 6vw, 5.5rem)' : 'clamp(3.25rem, 6vw, 5.3rem)',
      }}
    >
      <div className="container-site">
        {boxed ? (
          <div
            style={{
              backgroundColor: '#201f23',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '24px',
              padding: 'clamp(2rem, 4.5vw, 3.75rem) clamp(1.5rem, 4.5vw, 4rem)',
              boxShadow: '0 16px 48px rgba(0,0,0,0.28)',
            }}
          >
            {gridContent}
          </div>
        ) : (
          gridContent
        )}
      </div>
    </section>
  )
}
