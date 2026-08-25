import { cn } from '@/lib/cn'

/** The E• wordmark. Serif E with an offset dot, per the app. */
export function BrandMark({ size = 'sm', className }: { size?: 'sm' | 'lg'; className?: string }) {
  const box = size === 'lg' ? 'h-12' : 'h-8'
  return (
    <span
      className={cn('inline-flex select-none items-start', box, className)}
      role="img"
      aria-label="Elite"
    >
      <svg viewBox="0 0 44 40" className="h-full w-auto" aria-hidden="true">
        <text
          x="0"
          y="34"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="42"
          fontWeight="700"
          fill="currentColor"
        >
          E
        </text>
        <circle cx="37" cy="7" r="6" fill="currentColor" />
      </svg>
    </span>
  )
}