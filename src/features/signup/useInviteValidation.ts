import { useEffect, useState } from 'react'

import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { TIMING } from '@/lib/constants'
import { ApiError, mockApi } from '@/services/mockApi'

export type InviteStatus = 'idle' | 'checking' | 'valid' | 'invalid' | 'expired' | 'error'

type Resolved = { code: string; status: Exclude<InviteStatus, 'idle' | 'checking'>; bonus: number }

/**
 * Same tagged-result pattern as useUsernameAvailability: only the settled
 * answer is stored, and it's only reported when its tag matches what's typed.
 */
export function useInviteValidation(
  code: string,
  enabled: boolean,
): { status: InviteStatus; bonus: number } {
  const debounced = useDebouncedValue(code, TIMING.inviteDebounceMs)
  const [resolved, setResolved] = useState<Resolved | null>(null)

  useEffect(() => {
    if (!enabled || !debounced) return

    let cancelled = false

    mockApi
      .validateInvite(debounced)
      .then((result) => {
        if (cancelled) return
        setResolved({
          code: debounced,
          status: result.valid ? 'valid' : 'invalid',
          bonus: result.bonus,
        })
      })
      .catch((error: unknown) => {
        if (cancelled) return
        const expired = error instanceof ApiError && error.code === 'EXPIRED'
        setResolved({ code: debounced, status: expired ? 'expired' : 'error', bonus: 0 })
      })

    return () => {
      cancelled = true
    }
  }, [debounced, enabled])

  if (!enabled || !code) return { status: 'idle', bonus: 0 }
  if (resolved?.code === code) return { status: resolved.status, bonus: resolved.bonus }

  return { status: 'checking', bonus: 0 }
}