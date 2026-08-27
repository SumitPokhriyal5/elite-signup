import type { ButtonHTMLAttributes } from 'react'

import { cn } from '@/lib/cn'
import { Spinner } from './Spinner'

type Variant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  loading?: boolean
  fullWidth?: boolean
}

const VARIANTS: Record<Variant, string> = {
  primary: cn(
    'h-btn rounded-field bg-white text-black',
    'hover:enabled:bg-[#ededed] active:enabled:bg-[#e0e0e0]',
    // improvement #1 — drop opacity + hairline so disabled never reads as live
    'disabled:border disabled:border-line-subtle disabled:bg-white/30 disabled:text-fg-disabled',
  ),
  secondary: cn(
    'h-btn rounded-field border border-fg text-fg',
    'hover:enabled:bg-white/10 active:enabled:bg-white/[0.14]',
    'disabled:border-line disabled:text-fg-disabled',
  ),
  ghost: cn(
    'min-h-11 py-2 text-fg-muted underline-offset-4',
    'hover:enabled:text-fg hover:enabled:underline',
    'disabled:text-fg-disabled',
  ),
}

export function Button({
  variant = 'primary',
  loading = false,
  fullWidth = true,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading

  return (
    <button
      type="button"
      {...props}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={cn(
        'text-btn relative inline-flex items-center justify-center uppercase',
        'transition duration-150 active:enabled:scale-[0.99] disabled:cursor-not-allowed',
        fullWidth && variant !== 'ghost' && 'w-full',
        VARIANTS[variant],
        className,
      )}
    >
      {/* Label stays in flow while loading so the button never changes width */}
      <span className={cn(loading && 'invisible')}>{children}</span>
      {loading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <Spinner />
        </span>
      )}
    </button>
  )
}
