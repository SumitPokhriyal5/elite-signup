import { Navigate, useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'

import { useWizard } from '@/features/signup/WizardContext'
import { FLOW_ORDER, ROUTES } from '@/lib/routes'

/* SPEC.md §6.2 — you cannot deep-link past the furthest step you legitimately
   reached. Violations bounce to that step rather than to the start, so a
   refresh never costs progress. */

export function RequireFlow({ children }: { children: ReactNode }) {
  const { state } = useWizard()
  const { pathname } = useLocation()

  const target = FLOW_ORDER.indexOf(pathname)
  if (target === -1) return <>{children}</>

  if (target > 0 && !state.termsAccepted) return <Navigate to={ROUTES.terms} replace />
  if (target > 1 && !state.email) return <Navigate to={ROUTES.email} replace />
  if (target > 2 && !state.emailVerified) return <Navigate to={ROUTES.otp} replace />
  if (target > state.furthestIndex) {
    return <Navigate to={FLOW_ORDER[state.furthestIndex] ?? ROUTES.terms} replace />
  }

  return <>{children}</>
}

export function RequireSuccess({ children }: { children: ReactNode }) {
  const { state } = useWizard()
  if (state.submissionStatus !== 'success') return <Navigate to={ROUTES.splash} replace />
  return <>{children}</>
}