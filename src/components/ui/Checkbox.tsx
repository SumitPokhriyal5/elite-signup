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
        {/* The input IS the box — appearance-none lets us style it directly, and
            keeps the SVG a true sibling so peer-checked: actually matches. */}
        <span className="relative mt-0.5 inline-grid shrink-0 place-items-center">
          <input
            {...props}
            type="checkbox"
            id={inputId}
            aria-invalid={error ? true : undefined}
            className={cn(
              'peer h-6 w-6 cursor-pointer appearance-none rounded-md border transition-colors',
              'checked:border-fg checked:bg-white',
              error ? 'border-danger' : 'border-line hover:border-line-hover',
              className,
            )}
          />
          <svg
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute h-4 w-4 scale-0 text-black transition-transform duration-150 peer-checked:scale-100"
          >
            <path
              d="M3 8.5 6.5 12 13 4.5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>

        <label htmlFor={inputId} className="text-helper text-fg cursor-pointer select-none">
          {label}
        </label>
      </div>

      {error && <p className="text-error text-danger mt-2">{error}</p>}
    </div>
  )
}