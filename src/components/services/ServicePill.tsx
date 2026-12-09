interface ServicePillProps {
  label: string
  accent?: 'blue' | 'red'
  size?: 'sm' | 'md'
}

export default function ServicePill({
  label,
  accent = 'blue',
  size = 'md',
}: ServicePillProps) {
  const paddingClass =
    size === 'sm'
      ? 'px-3.5 py-1.5 text-[13px] md:text-[14px]'
      : 'px-4 py-2 text-[14px] md:text-[15px]'

  const isBlue = accent === 'blue'

  return (
    <span className="relative inline-flex rounded-full p-[1.5px] group/pill transition-transform duration-300 hover:-translate-y-0.5">
      {/* Always-visible subtle brand gradient rim, intensifies on pill or card hover */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full opacity-55 group-hover:opacity-80 group-hover/pill:opacity-100 transition-opacity duration-300"
        style={{
          background: isBlue
            ? 'linear-gradient(110deg, #1A56C8 0%, #4A7DE8 55%, #E8231A 100%)'
            : 'linear-gradient(110deg, #E8231A 0%, #F04840 55%, #1A56C8 100%)',
        }}
      />

      {/* Inner pill surface with crisp brand tint & indicator dot */}
      <span
        className={`relative inline-flex items-center gap-2.5 rounded-full font-medium leading-snug text-[#F5F4FF] transition-all duration-300 group-hover/pill:text-white ${paddingClass}`}
        style={{
          background: isBlue
            ? 'linear-gradient(135deg, #212536 0%, #24222c 100%)'
            : 'linear-gradient(135deg, #2e2026 0%, #24222c 100%)',
          boxShadow: isBlue
            ? '0 2px 12px rgba(26, 86, 200, 0.14)'
            : '0 2px 12px rgba(232, 35, 26, 0.14)',
        }}
      >
        <span
          aria-hidden="true"
          className="w-1.5 h-1.5 rounded-full shrink-0"
          style={{
            background: isBlue ? '#4A7DE8' : '#F04840',
            boxShadow: isBlue
              ? '0 0 8px rgba(74, 125, 232, 0.9)'
              : '0 0 8px rgba(240, 72, 64, 0.9)',
          }}
        />
        <span>{label}</span>
      </span>
    </span>
  )
}
