import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

type BannerProps = {
  variant?: 'error' | 'warning' | 'info'
  children: ReactNode
  action?: { label: string; onClick: () => void }
}

const TONE = {
  error: 'border-danger/40 bg-danger/10 text-danger',
  warning: 'border-warning/40 bg-warning/10 text-warning',
  info: 'border-line bg-white/5 text-fg-helper',
} as const

/** Step-level, persistent, sits above the fields. Contrast with Toast. */
export function Banner({ variant = 'error', children, action }: BannerProps) {
  return (
    <div
      role="alert"
      className={cn(
        'rounded-field animate-fade-up flex items-start gap-3 border px-4 py-3',
        TONE[variant],
      )}
    >
      <span className="text-helper flex-1">{children}</span>
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className="text-error shrink-0 uppercase underline underline-offset-4"
        >
          {action.label}
        </button>
      )}
    </div>
  )
}