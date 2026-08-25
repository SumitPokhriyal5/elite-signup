import { useReducedMotion } from 'framer-motion'

import { cn } from '@/lib/cn'

type Blob = {
  color: string
  size: string
  top: string
  left: string
  /** seconds */
  duration: number
  /** negative offsets so blobs start mid-cycle instead of in lockstep */
  delay: number
}

const BLOBS: Blob[] = [
  { color: '#ff3b30', size: '58vmax', top: '-18%', left: '-14%', duration: 22, delay: 0 },
  { color: '#ff9500', size: '46vmax', top: '-22%', left: '14%', duration: 26, delay: -4 },
  { color: '#ffd60a', size: '40vmax', top: '-26%', left: '38%', duration: 30, delay: -8 },
  { color: '#34c759', size: '50vmax', top: '-14%', left: '58%', duration: 24, delay: -2 },
  { color: '#00c7be', size: '46vmax', top: '-18%', left: '76%', duration: 28, delay: -6 },
  { color: '#0a84ff', size: '54vmax', top: '2%', left: '68%', duration: 20, delay: -10 },
  { color: '#5e5ce6', size: '60vmax', top: '18%', left: '30%', duration: 32, delay: -14 },
]

export function GradientMesh({ className }: { className?: string }) {
  const reduced = useReducedMotion()

  return (
    <div
      className={cn('absolute inset-0 overflow-hidden bg-[#05060a]', className)}
      aria-hidden="true"
    >
      {BLOBS.map((blob) => (
        <div
          key={blob.color}
          className="absolute rounded-full mix-blend-screen will-change-transform"
          style={{
            width: blob.size,
            height: blob.size,
            top: blob.top,
            left: blob.left,
            background: `radial-gradient(circle, ${blob.color} 0%, transparent 68%)`,
            filter: 'blur(40px)',
            animation: reduced
              ? undefined
              : `drift ${blob.duration}s ${blob.delay}s ease-in-out infinite alternate`,
          }}
        />
      ))}
      {/* Bottom fade — keeps the copy and button legible over the colour */}
      <div className="splash-veil absolute inset-0" />
    </div>
  )
}