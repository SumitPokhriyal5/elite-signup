import { useCallback, useEffect, useState } from 'react'

/** Wall-clock countdown. Survives tab throttling because it compares timestamps. */
export function useCountdown() {
  const [deadline, setDeadline] = useState<number | null>(null)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (deadline === null) return

    const id = window.setInterval(() => {
      const current = Date.now()
      setNow(current)
      if (current >= deadline) window.clearInterval(id)
    }, 250)

    return () => window.clearInterval(id)
  }, [deadline])

  const msLeft = deadline === null ? 0 : Math.max(0, deadline - now)

  const start = useCallback((ms: number) => {
    setNow(Date.now())
    setDeadline(Date.now() + ms)
  }, [])

  const stop = useCallback(() => setDeadline(null), [])

  return {
    msLeft,
    /** Still running. */
    active: msLeft > 0,
    /** Was started and has since hit zero. */
    finished: deadline !== null && msLeft === 0,
    start,
    stop,
  }
}

/** 29_400 -> "0:29" */
export function formatCountdown(ms: number) {
  const total = Math.ceil(ms / 1000)
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}