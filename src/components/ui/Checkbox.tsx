import { useId } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'

import { cn } from '@/lib/cn'

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: ReactNode
  error?: string
}

export function Checkbox({ label, error, id, className, ...props }: CheckboxProps) {
  const auto = useId()
  const inputId = id ?? auto

  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          {...props}
          type="checkbox"
          id={inputId}
          className="peer sr-only"
          aria-invalid={error ? true : undefined}
        />
        <label
          htmlFor={inputId}
          className={cn(
            'mt-0.5 grid h-6 w-6 shrink-0 cursor-pointer place-items-center rounded-md border transition-colors',
            'peer-focus-visible:shadow-[var(--focus-ring)]',
            'peer-checked:border-fg peer-checked:bg-white',
            error ? 'border-danger' : 'border-line hover:border-line-hover',
            className,
          )}
        >
          <svg
            viewBox="0 0 16 16"
            className="h-4 w-4 scale-0 text-black transition-transform peer-checked:scale-100"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3 8.5 6.5 12 13 4.5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </label>
        <label htmlFor={inputId} className="text-helper text-fg cursor-pointer select-none">
          {label}
        </label>
      </div>
      {error && <p className="text-error text-danger mt-2">{error}</p>}
    </div>
  )
}