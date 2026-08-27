import { useState } from 'react'

import { cn } from '@/lib/cn'

export type ChipOption = { value: string; label: string }

type ChipSelectProps = {
  options: ChipOption[]
  value: string[]
  onChange: (value: string[]) => void
  /** Max concurrent selections. Attempts beyond this fire onLimit. */
  max?: number
  /** Values that clear everything else when picked, e.g. "Prefer not to say". */
  exclusive?: string[]
  allowCustom?: boolean
  customPlaceholder?: string
  /** Return an error message to reject, or null to accept. */
  validateCustom?: (value: string) => string | null
  onLimit?: () => void
  label?: string
}

export function ChipSelect({
  options,
  value,
  onChange,
  max,
  exclusive = [],
  allowCustom = false,
  customPlaceholder = 'e.g. They/Them',
  validateCustom,
  onLimit,
  label = 'Options',
}: ChipSelectProps) {
  const [customOpen, setCustomOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [customError, setCustomError] = useState<string | null>(null)

  const custom = value.filter((v) => !options.some((o) => o.value === v))

  function toggle(option: string) {
    if (value.includes(option)) {
      onChange(value.filter((v) => v !== option))
      return
    }
    if (exclusive.includes(option)) {
      onChange([option])
      return
    }
    const cleaned = value.filter((v) => !exclusive.includes(v))
    if (max && cleaned.length >= max) {
      onLimit?.()
      return
    }
    onChange([...cleaned, option])
  }

  function closeCustom() {
    setCustomOpen(false)
    setDraft('')
    setCustomError(null)
  }

  function addCustom() {
    const trimmed = draft.trim()
    const message = validateCustom?.(trimmed) ?? null
    if (message) {
      setCustomError(message)
      return
    }

    const cleaned = value.filter((v) => !exclusive.includes(v))
    if (max && cleaned.length >= max) {
      onLimit?.()
      return
    }
    if (!cleaned.includes(trimmed)) onChange([...cleaned, trimmed])
    closeCustom()
  }

  return (
    <div>
      <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {[...options, ...custom.map((c) => ({ value: c, label: c }))].map((o) => {
          const selected = value.includes(o.value)
          return (
            <button
              key={o.value}
              type="button"
              role="checkbox"
              aria-checked={selected}
              onClick={() => toggle(o.value)}
              className={cn(
                'text-field rounded-full border px-4 py-2 transition active:scale-[0.97]',
                selected
                  ? 'border-fg bg-white text-black'
                  : 'border-line text-fg hover:border-line-hover hover:bg-white/5',
              )}
            >
              {o.label}
            </button>
          )
        })}

        {allowCustom && !customOpen && (
          <button
            type="button"
            onClick={() => setCustomOpen(true)}
            className="text-field border-line text-fg-muted hover:border-line-hover hover:text-fg rounded-full border border-dashed px-4 py-2 transition-colors"
          >
            + Custom
          </button>
        )}
      </div>

      {allowCustom && customOpen && (
        <div className="mt-3">
          <div className="flex gap-2">
            <input
              autoFocus
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value)
                if (customError) setCustomError(null)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  addCustom()
                }
                if (e.key === 'Escape') closeCustom()
              }}
              placeholder={customPlaceholder}
              maxLength={20}
              aria-label="Custom value"
              aria-invalid={customError ? true : undefined}
              className={cn(
                'rounded-field text-field placeholder:text-fg-disabled h-12 w-full border bg-transparent px-4 outline-none',
                customError ? 'border-danger' : 'border-line focus:border-fg',
              )}
            />
            <button
              type="button"
              onClick={addCustom}
              className="text-btn rounded-field shrink-0 bg-white px-5 text-black uppercase"
            >
              Add
            </button>
          </div>
          {customError && <p className="text-error text-danger mt-2">{customError}</p>}
        </div>
      )}
    </div>
  )
}
