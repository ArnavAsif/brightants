import { WORKING_PROCESS_CARDS } from '@/lib/services-data'

export default function WorkingProcessSection() {
  return (
    <section className="section bg-[#201f23] border-t border-white/[0.06]">
      <div className="container-site">
        <div className="text-center mb-12 md:mb-16">
          <span className="type-label mb-3 block" style={{ color: '#A8A6B8' }}>
            How we deliver
          </span>
          <h2 className="type-section-title text-[#F0EFFF]">
            Our Working{' '}
            <span className="text-grad-br">Process</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-7 pb-6">
          {WORKING_PROCESS_CARDS.map((card) => (
            <div
              key={card.step}
              className="group relative rounded-2xl overflow-visible min-h-[440px] md:min-h-[470px] transition-transform duration-500 ease-out hover:-translate-y-2"
            >
              {/* Gradient Card Surface */}
              <div
                className="relative h-full rounded-2xl px-6 sm:px-8 pt-9 pb-28 text-white overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.35)] border border-white/[0.12]"
                style={{ background: card.gradient }}
              >
                {/* Subtle dark readability scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-black/15 to-black/35"
                />

                {/* Content */}
                <div className="relative z-10 space-y-8 transition-transform duration-500 ease-out group-hover:translate-y-1.5">
                  {card.phases.map((phase) => (
                    <div key={phase.title}>
                      <h3 className="font-heading font-extrabold text-[19px] sm:text-[21px] uppercase tracking-[-0.015em] leading-tight mb-2.5 text-white">
                        {phase.title}
                      </h3>
                      <p className="text-[15px] leading-[1.6] text-white/90">
                        {phase.description}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Decorative Corner Watermark Icon */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.iconSvg}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute bottom-0 right-0 w-[150px] sm:w-[175px] h-auto opacity-85 transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              {/* Overlapping Step Number */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={card.numberSvg}
                alt={`Step ${card.step}`}
                className="pointer-events-none select-none absolute -bottom-7 left-4 w-[82px] sm:w-[96px] h-auto z-20 transition-transform duration-500 ease-out group-hover:-translate-y-3"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
