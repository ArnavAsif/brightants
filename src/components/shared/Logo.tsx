import Image from 'next/image'
import Link from 'next/link'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  asLink?: boolean
  className?: string
  src?: string
  imgAttrs?: Record<string, string>
}

const sizes = {
  sm: { width: 148, height: 37 },
  md: { width: 192, height: 48 },
  lg: { width: 224, height: 56 },
}

export default function Logo({
  size = 'md',
  asLink = true,
  className = '',
  src = '/logo.png',
  imgAttrs,
}: LogoProps) {
  const { width, height } = sizes[size]
  const resolvedSrc = src && src.trim() ? src : '/logo.png'
  const isDefaultLocal = resolvedSrc === '/logo.png'

  const img = isDefaultLocal ? (
    <Image
      src={resolvedSrc}
      alt="BrightAnts"
      width={width}
      height={height}
      className={`object-contain ${className}`}
      preload
      {...imgAttrs}
    />
  ) : (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={resolvedSrc}
      alt="BrightAnts"
      width={width}
      height={height}
      className={`object-contain ${className}`}
      {...imgAttrs}
    />
  )

  if (!asLink) return img

  return (
    <Link href="/" className="inline-flex items-center flex-shrink-0" aria-label="BrightAnts home">
      {img}
    </Link>
  )
}
