interface ServicePillProps {
  label: string
  size?: 'sm' | 'md'
}

export default function ServicePill({ label, size = 'md' }: ServicePillProps) {
  const paddingClass =
    size === 'sm'
      ? 'px-3.5 py-1.5 text-[13px] md:text-[14px]'
      : 'px-4 py-2 text-[14px] md:text-[15px]'

  return (
    <span className="relative inline-flex rounded-full p-[1.5px] group/pill">
      {/* Subtle resting border */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full border border-white/[0.1] transition-opacity duration-300 group-hover/pill:opacity-0"
      />
      {/* Brand gradient border reveal on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full opacity-0 group-hover/pill:opacity-100 transition-opacity duration-500 ease-out"
        style={{
          background: 'linear-gradient(90deg, #1A56C8 0%, #E8231A 100%)',
        }}
      />
      {/* Inner chip surface */}
      <span
        className={`relative rounded-full bg-[#252329] text-[#F0EFFF] font-medium leading-snug transition-colors duration-300 group-hover/pill:bg-[#222027] ${paddingClass}`}
      >
        {label}
      </span>
    </span>
  )
}
