import { useEffect } from 'react'

/** Native "leave site?" prompt. Browsers ignore custom text — only the flag matters. */
export function useBeforeUnload(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return

    function handler(event: BeforeUnloadEvent) {
      event.preventDefault()
      event.returnValue = ''
    }

    window.addEventListener('beforeunload', handler)
    return () => window.removeEventListener('beforeunload', handler)
  }, [enabled])
}