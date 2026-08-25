import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Tracks whether a scroll container has been read to the end.
 *
 * `reachedEnd` latches — scrolling back up must not re-disable the accept
 * button. `atEnd` stays live so the fade mask can follow the scroll position.
 * Content shorter than its container counts as read immediately, otherwise
 * short viewports would create an ungateable gate.
 */
export function useScrolledToEnd<T extends HTMLElement>(threshold = 24) {
  const ref = useRef<T>(null)
  const [atEnd, setAtEnd] = useState(false)
  const [reachedEnd, setReachedEnd] = useState(false)

  const check = useCallback(() => {
    const el = ref.current
    if (!el) return

    const fits = el.scrollHeight - el.clientHeight <= threshold
    const scrolled = el.scrollTop + el.clientHeight >= el.scrollHeight - threshold
    const done = fits || scrolled

    setAtEnd(done)
    if (done) setReachedEnd(true)
  }, [threshold])

  useEffect(() => {
    const el = ref.current
    if (!el) return

    check()
    el.addEventListener('scroll', check, { passive: true })

    // Font load or viewport change can flip a fitting container into a scrolling one
    const observer = new ResizeObserver(check)
    observer.observe(el)

    return () => {
      el.removeEventListener('scroll', check)
      observer.disconnect()
    }
  }, [check])

  return { ref, atEnd, reachedEnd }
}