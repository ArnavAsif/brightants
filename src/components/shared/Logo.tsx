import Image from 'next/image'
import Link from 'next/link'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  asLink?: boolean
  className?: string
}

const sizes = {
  sm: { width: 148, height: 37 },
  md: { width: 192, height: 48 },
  lg: { width: 224, height: 56 },
}

export default function Logo({ size = 'md', asLink = true, className = '' }: LogoProps) {
  const { width, height } = sizes[size]

  const img = (
    <Image
      src="/logo.png"
      alt="BrightAnts"
      width={width}
      height={height}
      className={`object-contain ${className}`}
      preload
    />
  )

  if (!asLink) return img

  return (
    <Link href="/" className="inline-flex items-center flex-shrink-0" aria-label="BrightAnts home">
      {img}
    </Link>
  )
}
