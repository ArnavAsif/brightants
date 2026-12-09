import ContactForm from '@/components/shared/ContactForm'
import { SERVICE_OFFICES } from '@/lib/services-data'

export default function ServiceContactSection() {
  return (
    <section
      id="contact"
      className="section bg-[#1a191c] border-t border-white/[0.06] relative overflow-hidden"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 w-[460px] h-[460px] rounded-full opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(26,86,200,0.45) 0%, transparent 70%)',
        }}
      />

      <div className="container-site relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Contact Info & Offices */}
          <div className="lg:col-span-5">
            <span className="type-label mb-4 block" style={{ color: '#A8A6B8' }}>
              Get in touch
            </span>
            <h2 className="type-section-title text-[#F0EFFF] mb-4">
              Contact Us
            </h2>
            <p className="type-body text-[#A8A6B8] mb-10 max-w-md">
              Have a project in mind or want to discuss which service fits your
              goals? Drop us a message and our team will respond promptly.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {SERVICE_OFFICES.map((office) => (
                <div
                  key={office.label}
                  className="rounded-xl bg-[#201f23] border border-white/[0.07] p-6 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-heading font-bold text-[13px] uppercase tracking-[0.1em] text-[#F0EFFF] mb-3">
                      {office.label}
                    </h3>
                    <address className="not-italic text-[14px] leading-relaxed text-[#A8A6B8] mb-5">
                      {office.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>

                  <div className="space-y-2 text-[14px] pt-4 border-t border-white/[0.06]">
                    <p className="text-[#A8A6B8]">
                      <span className="text-[#6A6878] mr-1.5">Phone:</span>
                      <a
                        href={office.phoneHref}
                        className="text-[#8AAFF0] hover:text-white transition-colors"
                      >
                        {office.phone}
                      </a>
                    </p>
                    {office.email && (
                      <p className="text-[#A8A6B8]">
                        <span className="text-[#6A6878] mr-1.5">Email:</span>
                        <a
                          href={`mailto:${office.email}`}
                          className="text-[#8AAFF0] hover:text-white transition-colors break-all"
                        >
                          {office.email}
                        </a>
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Live Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#201f23] border border-white/[0.08] p-6 sm:p-8 lg:p-10 shadow-[0_16px_48px_rgba(0,0,0,0.3)]">
              <h3 className="type-card-title text-[#F0EFFF] mb-2">
                Ask Us Anything!
              </h3>
              <p className="type-body-sm text-[#A8A6B8] mb-7">
                Tell us about your project, timeline, or goals and we&apos;ll get
                right back to you.
              </p>
              <ContactForm variant="dark" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
