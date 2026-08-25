import { useEffect, useRef } from 'react'
import type { ClipboardEvent, KeyboardEvent } from 'react'

import { cn } from '@/lib/cn'

type OtpInputProps = {
  value: string
  onChange: (value: string) => void
  onComplete?: (value: string) => void
  length?: number
  disabled?: boolean
  error?: boolean
  /** Shake on a failed verify — flip false→true to retrigger. */
  shake?: boolean
  autoFocus?: boolean
}

export function OtpInput({
  value,
  onChange,
  onComplete,
  length = 6,
  disabled = false,
  error = false,
  shake = false,
  autoFocus = true,
}: OtpInputProps) {
  const refs = useRef<Array<HTMLInputElement | null>>([])

  useEffect(() => {
    if (autoFocus && !disabled) refs.current[0]?.focus()
  }, [autoFocus, disabled])

  function commit(next: string) {
    onChange(next)
    if (next.length === length) onComplete?.(next)
  }

  function setCharAt(index: number, char: string) {
    const chars = value.padEnd(length, ' ').split('')
    chars[index] = char || ' '
    return chars.join('').replace(/ +$/, '').replace(/ /g, '')
  }

  function handleInput(index: number, raw: string) {
    const digit = raw.replace(/\D/g, '').slice(-1)
    if (!digit) return

    // Rebuild left-to-right so a mid-string edit can't leave holes
    const chars = value.split('')
    chars[index] = digit
    commit(chars.join('').slice(0, length))

    if (index < length - 1) refs.current[index + 1]?.focus()
  }

  function handleKeyDown(index: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace') {
      e.preventDefault()
      if (value[index]) {
        commit(setCharAt(index, ''))
      } else if (index > 0) {
        refs.current[index - 1]?.focus()
        commit(value.slice(0, index - 1))
      }
      return
    }
    if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault()
      refs.current[index - 1]?.focus()
    }
    if (e.key === 'ArrowRight' && index < length - 1) {
      e.preventDefault()
      refs.current[index + 1]?.focus()
    }
    if (e.key === 'Home') {
      e.preventDefault()
      refs.current[0]?.focus()
    }
    if (e.key === 'End') {
      e.preventDefault()
      refs.current[Math.min(value.length, length - 1)]?.focus()
    }
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    e.preventDefault()
    const digits = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length)
    if (!digits) return
    commit(digits)
    refs.current[Math.min(digits.length, length - 1)]?.focus()
  }

  return (
    <div
      role="group"
      aria-label={`${length} digit verification code`}
      className={cn('flex gap-2 sm:gap-3', shake && 'animate-shake')}
    >
      {Array.from({ length }).map((_, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el
          }}
          value={value[i] ?? ''}
          onChange={(e) => handleInput(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()}
          disabled={disabled}
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={1}
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          aria-label={`Digit ${i + 1}`}
          className={cn(
            'h-14 w-full min-w-0 border-b-2 bg-transparent text-center text-2xl font-semibold',
            'outline-none transition-colors disabled:opacity-50',
            'focus-visible:shadow-none',
            error
              ? 'border-danger'
              : value[i]
                ? 'border-fg'
                : 'border-line focus:border-fg',
          )}
        />
      ))}
    </div>
  )
}