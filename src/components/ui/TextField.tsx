import { forwardRef, useId } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'

import { cn } from '@/lib/cn'

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'> & {
  label: string
  helper?: ReactNode
  error?: string
  /** Non-blocking note — shown in place of helper, e.g. "@name is available!" */
  hint?: { tone: 'success' | 'warning'; message: string }
  prefix?: ReactNode
  suffix?: ReactNode
  counter?: { value: number; max: number; showFrom?: number }
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, helper, error, hint, prefix, suffix, counter, className, id, ...props },
  ref,
) {
  const auto = useId()
  const inputId = id ?? auto
  const describedBy = `${inputId}-desc`

  const showCounter = counter && counter.value >= (counter.showFrom ?? counter.max - 10)
  const nearLimit = counter && counter.value >= counter.max - 2

  return (
    <div className="w-full">
      <div className="flex items-baseline justify-between">
        <label htmlFor={inputId} className="text-label text-fg-muted uppercase">
          {label}
        </label>
        {showCounter && (
          <span className={cn('text-error', nearLimit ? 'text-warning' : 'text-fg-muted')}>
            {counter.value}/{counter.max}
          </span>
        )}
      </div>

      <div
        className={cn(
          'rounded-field h-field mt-2 flex items-center gap-2 border px-4 transition-colors',
          'focus-within:shadow-(--focus-ring)',
          error ? 'border-danger' : 'border-line focus-within:border-fg hover:border-line-hover',
          props.disabled && 'opacity-60',
        )}
      >
        {prefix && <span className="text-field text-fg-muted shrink-0">{prefix}</span>}

        <input
          {...props}
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || helper || hint ? describedBy : undefined}
          className={cn(
            'text-field placeholder:text-fg-disabled w-full min-w-0 bg-transparent',
            'outline-none focus-visible:shadow-none',
            'placeholder:uppercase placeholder:tracking-[0.02em]',
            className,
          )}
        />

        {suffix && <span className="flex shrink-0 items-center">{suffix}</span>}
      </div>

      {/* One slot: error wins, then hint, then helper. Keeps vertical rhythm stable. */}
      <div id={describedBy} aria-live="polite" className="mt-3">
        {error ? (
          <p className="text-error text-danger animate-fade-up">{error}</p>
        ) : hint ? (
          <p className={cn('text-error', hint.tone === 'success' ? 'text-success' : 'text-warning')}>
            {hint.message}
          </p>
        ) : helper ? (
          <p className="text-helper text-fg-helper">{helper}</p>
        ) : null}
      </div>
    </div>
  )
})