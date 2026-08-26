import { useEffect, useState } from 'react'

import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { TIMING } from '@/lib/constants'
import { mockApi } from '@/services/mockApi'

export type AvailabilityStatus = 'idle' | 'checking' | 'available' | 'taken' | 'error'

/** A settled answer, tagged with the username it actually applies to. */
type Resolved = { username: string; status: 'available' | 'taken' | 'error' }

/**
 * Debounced availability lookup. SPEC §5.4.
 *
 * `enabled` should be the result of local validation — there's no point asking
 * the server about a username that can't be used anyway.
 *
 * Only the settled result lives in state. `idle` and `checking` are derived at
 * render time, which keeps setState out of the effect body and makes staleness
 * impossible to represent: a result is only reported when its tag matches what
 * is currently typed.
 */
export function useUsernameAvailability(username: string, enabled: boolean): AvailabilityStatus {
  const debounced = useDebouncedValue(username, TIMING.usernameDebounceMs)
  const [resolved, setResolved] = useState<Resolved | null>(null)

  useEffect(() => {
    if (!enabled || !debounced) return

    // Cancellation flag, not an abort — a late response for a username the user
    // has already moved on from must not be stored.
    let cancelled = false

    mockApi
      .checkUsername(debounced)
      .then((result) => {
        if (!cancelled) {
          setResolved({ username: debounced, status: result.available ? 'available' : 'taken' })
        }
      })
      .catch(() => {
        if (!cancelled) setResolved({ username: debounced, status: 'error' })
      })

    return () => {
      cancelled = true
    }
  }, [debounced, enabled])

  if (!enabled || !username) return 'idle'
  if (resolved?.username === username) return resolved.status

  // Debounce still settling, or a request in flight for this value
  return 'checking'
}