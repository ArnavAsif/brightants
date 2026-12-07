import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CTAButton from '@/components/shared/CTAButton'

export const metadata: Metadata = {
  title: 'About',
  description: 'BrightAnts is a remote-first expert design and development team built as a trusted overflow partner for agencies and companies worldwide.',
}

const stats = [
  { value: '50+', label: 'Projects delivered', accent: '#1A56C8' },
  { value: '24h', label: 'Avg. turnaround', accent: '#E8231A' },
  { value: '100%', label: 'Expert talent', accent: '#1A56C8' },
  { value: '98%', label: 'Client retention', accent: '#E8231A' },
]

const team = [
  {
    initials: 'AM',
    name: 'Alex M.',
    role: 'Lead Designer',
    accent: '#1A56C8',
    photo: 'https://i.pravatar.cc/600?img=47',
    linkedin: 'https://linkedin.com/in/alexm-brightants',
    bio: 'Ex-agency creative lead with 10+ years designing for global brands. Figma power user and design systems specialist.',
  },
  {
    initials: 'SK',
    name: 'Sam K.',
    role: 'Lead Developer',
    accent: '#E8231A',
    photo: 'https://i.pravatar.cc/600?img=11',
    linkedin: 'https://linkedin.com/in/samk-brightants',
    bio: 'Expert full-stack developer specialising in Shopify and WordPress. Clean code, fast builds, zero fuss.',
  },
  {
    initials: 'JL',
    name: 'Jordan L.',
    role: 'CRO Specialist',
    accent: '#1A56C8',
    photo: 'https://i.pravatar.cc/600?img=69',
    linkedin: 'https://linkedin.com/in/jordanl-brightants',
    bio: 'Conversion rate optimisation lead with a background in behavioural psychology and data-driven test design.',
  },
]

const values = [
  {
    n: '01',
    title: 'Quality',
    body: "We don't do good enough. Every piece of work we deliver is something we'd be proud to put our name on — because often, our clients are putting theirs on it.",
    accent: '#1A56C8',
  },
  {
    n: '02',
    title: 'Speed',
    body: 'Fast turnaround isn\'t a sales promise — it\'s structural. We built our team specifically so "24 hours" is the default, not the exception.',
    accent: '#E8231A',
  },
  {
    n: '03',
    title: 'Transparency',
    body: "If a brief is unclear, we say so. If a timeline is unrealistic, we'll flag it. We treat clients as partners, not transactions.",
    accent: '#1A56C8',
  },
  {
    n: '04',
    title: 'Partnership',
    body: "The best overflow partner is one nobody notices. We integrate seamlessly, adopt your process, and let your agency take all the credit.",
    accent: '#E8231A',
  },
]

export default function AboutPage() {
  return (
    <>
      <Header />
      <main style={{ backgroundColor: '#1a191c' }}>

        {/* Hero */}
        <section className="section" style={{ backgroundColor: '#1a191c', position: 'relative', overflow: 'hidden', paddingTop: 'clamp(6.5rem, 11vw, 10rem)' }}>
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
            <span className="type-label mb-6 block" style={{ color: '#A8A6B8' }}>Our story</span>
            <h1
              className="font-heading font-bold mb-8"
              style={{ fontSize: 'clamp(2.75rem, 7vw, 6rem)', lineHeight: 0.95, letterSpacing: '-0.03em', color: '#F0EFFF' }}
            >
              The agency{' '}
              <br />
              <span style={{
                background: 'linear-gradient(90deg, #1A56C8, #E8231A)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>built for agencies.</span>
            </h1>
            <p style={{ color: '#A8A6B8', fontSize: '1.125rem', lineHeight: 1.7, maxWidth: '36rem' }}>
              A remote-first team of expert designers and developers — built from day one to be the most reliable partner an agency can have.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="section" style={{ backgroundColor: '#201f23' }}>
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
                  className="font-heading font-bold pl-8"
                  style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', lineHeight: 1.2, letterSpacing: '-0.025em', color: '#F0EFFF' }}
                >
                  &ldquo;Agencies needed a partner they could actually trust with their client work.&rdquo;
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
                <p style={{ color: '#A8A6B8', lineHeight: 1.75, fontSize: '0.9375rem' }}>
                  BrightAnts started when its founders kept seeing the same problem: great agencies turning down work because they were at capacity — or worse, taking on work and overstretching their teams, hurting quality and burning people out.
                </p>
                <p style={{ color: '#A8A6B8', lineHeight: 1.75, fontSize: '0.9375rem' }}>
                  The solution wasn&apos;t more freelancers. What agencies needed was a partner — a team that behaved like an extension of their own studio, with the reliability of an in-house hire and the flexibility of a contractor.
                </p>
                <p style={{ color: '#A8A6B8', lineHeight: 1.75, fontSize: '0.9375rem' }}>
                  We&apos;re a small, expert team who&apos;ve spent years inside agencies and startups. We know how briefs work, how timelines compress, and how to deliver work that survives client review.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats bar */}
        <div style={{ backgroundColor: '#252329', borderTop: '1px solid rgba(255,255,255,0.07)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="container-site">
            <div className="grid grid-cols-2 md:grid-cols-4">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`py-6 px-3 sm:py-8 md:py-10 text-center border-white/[0.07] ${
                    i % 2 === 0 ? 'border-r' : 'md:border-r'
                  } ${i < 2 ? 'border-b md:border-b-0' : ''} ${
                    i === stats.length - 1 ? 'md:border-r-0' : ''
                  }`}
                >
                  <div
                    className="font-heading font-bold"
                    style={{
                      fontSize: 'clamp(2rem, 4vw, 3.5rem)',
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
                  <div style={{ color: '#6A6878', fontSize: '0.8125rem', letterSpacing: '0.05em', textTransform: 'uppercase', fontWeight: 500 }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team */}
        <section className="section" style={{ backgroundColor: '#1a191c' }}>
          <div className="container-site">
            <div className="mb-14">
              <span className="type-label mb-4 block" style={{ color: '#A8A6B8' }}>The team</span>
              <h2
                className="font-heading font-bold"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)', lineHeight: 1.1, letterSpacing: '-0.025em', color: '#F0EFFF' }}
              >
                Expert. Remote. Reliable.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {team.map((member) => (
                <div
                  key={member.name}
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
                    {/* eslint-disable-next-line @next/next/no-img-element */}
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
                    </div>
                    <p style={{ color: member.accent, fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.75rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                      {member.role}
                    </p>
                    <p style={{ color: '#A8A6B8', fontSize: '0.875rem', lineHeight: 1.65 }}>
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section" style={{ backgroundColor: '#201f23' }}>
          <div className="container-site">
            <div className="mb-14">
              <span className="type-label mb-4 block" style={{ color: '#A8A6B8' }}>How we operate</span>
              <h2
                className="font-heading font-bold"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)', lineHeight: 1.1, letterSpacing: '-0.025em', color: '#F0EFFF' }}
              >
                What we stand for
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value) => (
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
                      fontSize: '0.75rem',
                      letterSpacing: '0.1em',
                      color: value.accent,
                    }}
                  >
                    {value.n}
                  </div>
                  <h3
                    className="font-heading font-semibold mb-3"
                    style={{ fontSize: '1.25rem', color: '#F0EFFF', letterSpacing: '-0.01em' }}
                  >
                    {value.title}
                  </h3>
                  <p style={{ color: '#A8A6B8', fontSize: '0.9375rem', lineHeight: 1.7 }}>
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
              <h2
                className="font-heading font-bold"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', lineHeight: 1.1, letterSpacing: '-0.025em', color: '#F0EFFF' }}
              >
                Sound like the right fit?
              </h2>

              <CTAButton href="/contact" className="flex-shrink-0">Start a conversation →</CTAButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
