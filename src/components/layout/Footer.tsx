import Link from 'next/link'
import Logo from '@/components/shared/Logo'
import { getCmsPageState } from '@/lib/cms-content'
import { cmsField, cmsSection } from '@/lib/cms-attrs'

const services = ['Web & UI Design', 'Shopify Development', 'CRO Test Design', 'WordPress Development', 'Design Systems', 'Ongoing Retainers']
const nav = ['Work', 'Services', 'About', 'Blog', 'Contact']

export default async function Footer() {
  const globalCms = await getCmsPageState('global')
  const footerSec = globalCms.sections.find((s) => s.id === 'footer')
  if (footerSec && (!footerSec.isVisible || footerSec.isDeleted)) {
    return null
  }

  const v = globalCms.values
  const logoSrc = v['footer.logo_image'] || '/logo.png'
  const tagline =
    v['footer.tagline'] ||
    'Expert design & development overflow for agencies and product teams worldwide. Delivered in 24 hours.'
  const availabilityBadge = v['footer.availability_badge'] || 'Taking new projects now'
  const email = v['footer.email'] || 'hello@brightants.com'
  const responseLine = v['footer.response_line'] || 'Instant response'
  const hoursLine = v['footer.hours_line'] || 'Mon–Fri · All time zones'
  const brandName = v['footer.copyright_brand'] || 'BrightAnts'

  return (
    <footer
      {...cmsSection('global', 'footer', 'Site Footer')}
      className="relative overflow-hidden"
      style={{ background: '#111013' }}
    >
      {/* Top gradient line */}
      <div className="h-[2px] w-full" style={{ background: 'linear-gradient(90deg, #1A56C8, #4A7DE8, #E8231A)' }} />

      {/* Subtle glow orbs */}
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full pointer-events-none opacity-[0.05]" style={{ background: 'radial-gradient(circle, #1A56C8, transparent)' }} />
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none opacity-[0.05]" style={{ background: 'radial-gradient(circle, #E8231A, transparent)' }} />

      <div className="container-site py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-16">

          {/* Brand col */}
          <div className="lg:col-span-4">
            <Logo
              size="md"
              asLink={false}
              src={logoSrc}
              imgAttrs={cmsField('global', 'footer', 'logo_image', 'image', 'Footer Logo Image')}
              className="mb-5"
            />
            <p
              {...cmsField('global', 'footer', 'tagline', 'textarea', 'Brand Tagline')}
              className="text-[#8E8C9E] type-body-sm leading-relaxed mb-6 max-w-xs"
            >
              {tagline}
            </p>
            {/* Availability badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border" style={{ borderColor: 'rgba(26,86,200,0.3)', background: 'rgba(26,86,200,0.08)' }}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60" style={{ background: '#1A56C8' }} />
                <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: '#1A56C8' }} />
              </span>
              <span
                {...cmsField('global', 'footer', 'availability_badge', 'text', 'Availability Badge')}
                className="text-[14px] font-medium"
                style={{ color: '#8AAFF0' }}
              >
                {availabilityBadge}
              </span>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 lg:col-start-6">
            <p className="type-label mb-5">Services</p>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <Link href="/services" className="text-[14px] lg:text-[16px] text-[#8E8C9E] hover:text-white transition-colors duration-200">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <p className="type-label mb-5">Navigation</p>
            <ul className="space-y-3">
              {nav.map((n) => (
                <li key={n}>
                  <Link href={`/${n.toLowerCase()}`} className="text-[14px] lg:text-[16px] text-[#8E8C9E] hover:text-white transition-colors duration-200">{n}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2 lg:col-start-11">
            <p className="type-label mb-5">Contact</p>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${email}`}
                  {...cmsField('global', 'footer', 'email', 'text', 'Contact Email')}
                  className="text-[14px] lg:text-[16px] text-[#8E8C9E] hover:text-white transition-colors duration-200"
                >
                  {email}
                </a>
              </li>
              <li
                {...cmsField('global', 'footer', 'response_line', 'text', 'Response Line')}
                className="text-[14px] lg:text-[16px] text-[#8E8C9E]"
              >
                {responseLine}
              </li>
              <li
                {...cmsField('global', 'footer', 'hours_line', 'text', 'Working Hours Line')}
                className="text-[14px] lg:text-[16px] text-[#8E8C9E]"
              >
                {hoursLine}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[14px] text-[#7A7888]">
            © {new Date().getFullYear()}{' '}
            <span {...cmsField('global', 'footer', 'copyright_brand', 'text', 'Copyright Brand Name')}>
              {brandName}
            </span>
            . All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-[14px] text-[#7A7888]">
            <span>Made with</span>
            {/* Mini slash logo motif */}
            <span className="inline-flex gap-0.5 mx-1">
              <span className="w-0.5 h-3 rounded-sm inline-block" style={{ background: '#1A56C8', transform: 'skewX(-12deg)' }} />
              <span className="w-0.5 h-3 rounded-sm inline-block" style={{ background: '#E8231A', transform: 'skewX(-12deg)' }} />
            </span>
            <span>by {brandName}</span>
          </div>
          <div className="flex gap-5">
            <Link href="/privacy" className="text-[14px] text-[#7A7888] hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="text-[14px] text-[#7A7888] hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
