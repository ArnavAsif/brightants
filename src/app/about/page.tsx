import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CTAButton from '@/components/shared/CTAButton'
import { getPageContents } from '@/lib/db'
import { parseAboutContent } from '@/lib/about-content'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'About',
  description: 'BrightAnts is a remote-first expert design and development team built as a trusted overflow partner for agencies and companies worldwide.',
}

export default async function AboutPage() {
  const rows = await getPageContents('about')
  const content = parseAboutContent(rows)

  const teamGridClass =
    content.team.members.length === 4
      ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'
      : content.team.members.length === 2
        ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
        : content.team.members.length === 1
          ? 'grid grid-cols-1 max-w-md gap-6'
          : 'grid grid-cols-1 md:grid-cols-3 gap-6'

  const storyParagraphs = [
    content.mission.para1,
    content.mission.para2,
    content.mission.para3,
  ].filter((p) => p.length > 0)

  return (
    <>
      <Header />
      <main style={{ backgroundColor: '#1a191c' }}>

        {/* Hero */}
        <section
          style={{
            backgroundColor: '#1a191c',
            position: 'relative',
            overflow: 'hidden',
            paddingTop: 'clamp(6.5rem, 11vw, 9.5rem)',
            paddingBottom: 'clamp(2.5rem, 6vw, 5.3rem)',
          }}
        >
          <div style={{
            position: 'absolute', top: '-15%', right: '-8%',
            width: '600px', height: '600px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(26,86,200,0.15) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute', bottom: '-10%', left: '-5%',
            width: '400px', height: '400px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(232,35,26,0.12) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          <div className="container-site" style={{ position: 'relative' }}>
            <span className="type-label mb-6 block" style={{ color: '#A8A6B8' }}>{content.hero.label}</span>
            <h1 className="type-hero mb-8" style={{ color: '#F0EFFF' }}>
              {content.hero.headlineLine1}
              {content.hero.headlineLine2 && (
                <>
                  {' '}
                  <br />
                  <span style={{
                    background: 'linear-gradient(90deg, #1A56C8, #E8231A)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>{content.hero.headlineLine2}</span>
                </>
              )}
            </h1>
            <p className="type-lead max-w-xl" style={{ color: '#A8A6B8' }}>
              {content.hero.subline}
            </p>
          </div>
        </section>

        {/* Mission */}
        <section
          style={{
            backgroundColor: '#201f23',
            paddingTop: 'clamp(2.5rem, 4vw, 4rem)',
            paddingBottom: 'clamp(3.5rem, 7vw, 6.5rem)',
          }}
        >
          <div className="container-site">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              {/* Left: big quote */}
              <div style={{ position: 'relative' }}>
                <div
                  style={{
                    position: 'absolute',
                    top: 0, left: 0,
                    width: '3px',
                    height: '100%',
                    background: 'linear-gradient(180deg, #1A56C8, #E8231A)',
                    borderRadius: '2px',
                  }}
                />
                <blockquote
                  className="font-heading font-bold pl-8 text-[24px] md:text-[32px] lg:text-[40px]"
                  style={{ lineHeight: 1.2, letterSpacing: '-0.025em', color: '#F0EFFF' }}
                >
                  &ldquo;{content.mission.quote}&rdquo;
                </blockquote>
                {/* Decorative slash */}
                <div
                  style={{
                    marginTop: '2.5rem',
                    marginLeft: '2rem',
                    width: '48px',
                    height: '3px',
                    background: 'linear-gradient(90deg, #1A56C8, #E8231A)',
                    borderRadius: '2px',
                    transform: 'skewX(-20deg)',
                  }}
                />
              </div>

              {/* Right: paragraphs */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {storyParagraphs.map((paragraph, idx) => (
                  <p key={idx} className="type-body" style={{ color: '#A8A6B8' }}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Stats bar */}
        <div style={{ backgroundColor: '#252329', borderTop: '1px solid rgba(255,255,255,0.07)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="container-site">
            <div className="grid grid-cols-2 md:grid-cols-4">
              {content.stats.map((stat, i) => (
                <div
                  key={`${stat.label}-${i}`}
                  className={`py-6 px-3 sm:py-8 md:py-10 text-center border-white/[0.07] ${
                    i % 2 === 0 ? 'border-r' : 'md:border-r'
                  } ${i < 2 ? 'border-b md:border-b-0' : ''} ${
                    i === content.stats.length - 1 ? 'md:border-r-0' : ''
                  }`}
                >
                  <div
                    className="font-heading font-bold text-[36px] md:text-[48px] lg:text-[56px]"
                    style={{
                      lineHeight: 1,
                      letterSpacing: '-0.03em',
                      background: `linear-gradient(90deg, ${stat.accent}, ${stat.accent === '#1A56C8' ? '#4A7DE8' : '#F04840'})`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-[12px] sm:text-[14px]" style={{ color: '#8E8C9E', letterSpacing: '0.05em', textTransform: 'uppercase', fontWeight: 500 }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team */}
        {content.team.members.length > 0 && (
          <section className="section" style={{ backgroundColor: '#1a191c' }}>
            <div className="container-site">
              <div className="mb-14">
                <span className="type-label mb-4 block" style={{ color: '#A8A6B8' }}>{content.team.label}</span>
                <h2 className="type-section-title" style={{ color: '#F0EFFF' }}>
                  {content.team.heading}
                </h2>
              </div>

              <div className={teamGridClass}>
                {content.team.members.map((member, idx) => (
                  <div
                    key={`${member.name}-${idx}`}
                    className="group"
                    style={{
                      backgroundColor: '#252329',
                      border: '1px solid rgba(255,255,255,0.07)',
                      borderRadius: '16px',
                      overflow: 'hidden',
                      transition: 'border-color 0.3s ease',
                    }}
                  >
                    {/* Photo */}
                    <div style={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden', background: `linear-gradient(135deg, ${member.accent}22, ${member.accent}44)` }}>
                      {member.photo ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={member.photo}
                          alt={member.name}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            objectPosition: 'top center',
                            display: 'block',
                            transition: 'transform 0.5s ease',
                          }}
                          className="group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span
                            className="font-heading font-bold text-4xl tracking-tight"
                            style={{ color: '#F0EFFF', opacity: 0.7 }}
                          >
                            {member.initials}
                          </span>
                        </div>
                      )}
                      {/* Bottom fade into card */}
                      <div style={{
                        position: 'absolute',
                        bottom: 0, left: 0, right: 0,
                        height: '40%',
                        background: 'linear-gradient(to top, #252329 0%, rgba(37,35,41,0.5) 60%, transparent 100%)',
                        pointerEvents: 'none',
                      }} />
                      {/* Accent top bar */}
                      <div style={{
                        position: 'absolute',
                        top: 0, left: 0, right: 0,
                        height: '3px',
                        background: `linear-gradient(90deg, ${member.accent}, transparent)`,
                      }} />
                    </div>

                    {/* Info */}
                    <div style={{ padding: '1.25rem 1.5rem 1.5rem' }}>
                      {/* Name row */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.25rem' }}>
                        <h3
                          className="font-heading font-bold"
                          style={{ fontSize: '1.125rem', color: '#F0EFFF', letterSpacing: '-0.02em' }}
                        >
                          {member.name}
                        </h3>
                        {member.linkedin && (
                          <a
                            href={member.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} on LinkedIn`}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: '30px',
                              height: '30px',
                              borderRadius: '6px',
                              border: '1px solid rgba(255,255,255,0.1)',
                              color: '#A8A6B8',
                              flexShrink: 0,
                              transition: 'color 0.2s, border-color 0.2s, background 0.2s',
                            }}
                            className="hover:text-white hover:border-white/30 hover:bg-white/5"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                            </svg>
                          </a>
                        )}
                      </div>
                      {member.role && (
                        <p style={{ color: member.accent, fontSize: '12px', fontWeight: 600, marginBottom: '0.75rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                          {member.role}
                        </p>
                      )}
                      {member.bio && (
                        <p className="type-body-sm" style={{ color: '#A8A6B8' }}>
                          {member.bio}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Values */}
        <section className="section" style={{ backgroundColor: '#201f23' }}>
          <div className="container-site">
            <div className="mb-14">
              <span className="type-label mb-4 block" style={{ color: '#A8A6B8' }}>{content.values.label}</span>
              <h2 className="type-section-title" style={{ color: '#F0EFFF' }}>
                {content.values.heading}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {content.values.items.map((value) => (
                <div
                  key={value.n}
                  style={{
                    backgroundColor: '#252329',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '12px',
                    padding: '2rem',
                  }}
                >
                  <div
                    className="font-heading font-bold mb-4"
                    style={{
                      fontSize: '14px',
                      letterSpacing: '0.1em',
                      color: value.accent,
                    }}
                  >
                    {value.n}
                  </div>
                  <h3 className="type-card-title mb-3" style={{ color: '#F0EFFF' }}>
                    {value.title}
                  </h3>
                  <p className="type-body" style={{ color: '#A8A6B8' }}>
                    {value.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section" style={{ backgroundColor: '#1a191c' }}>
          <div className="container-site">
            <div
              style={{
                borderRadius: '16px',
                border: '1px solid rgba(255,255,255,0.07)',
                padding: 'clamp(2.5rem, 5vw, 4rem)',
                background: 'linear-gradient(135deg, rgba(26,86,200,0.08) 0%, rgba(232,35,26,0.08) 100%)',
                display: 'flex',
                flexDirection: 'column',
                gap: '2rem',
                alignItems: 'flex-start',
              }}
              className="md:flex-row md:items-center md:justify-between"
            >
              <h2 className="type-sub-title" style={{ color: '#F0EFFF' }}>
                {content.cta.heading}
              </h2>

              <CTAButton href={content.cta.buttonHref} className="flex-shrink-0">{content.cta.buttonText}</CTAButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
