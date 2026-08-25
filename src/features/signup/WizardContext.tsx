import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react'
import type { ReactNode } from 'react'

import { STORAGE_KEY } from '@/lib/constants'
import { INITIAL_STATE, type SignupState } from './types'

/* Step 2 scaffold: persists and exposes state so routing and guards work end
   to end. The full step machine — transition rules, exit confirmation,
   beforeunload — lands in Step 6. */

type Action =
  | { type: 'patch'; payload: Partial<SignupState> }
  | { type: 'reachIndex'; payload: number }
  | { type: 'reset' }

function reducer(state: SignupState, action: Action): SignupState {
  switch (action.type) {
    case 'patch':
      return { ...state, ...action.payload }
    case 'reachIndex':
      return { ...state, furthestIndex: Math.max(state.furthestIndex, action.payload) }
    case 'reset':
      return INITIAL_STATE
    default:
      return state
  }
}

function hydrate(): SignupState {
  if (typeof window === 'undefined') return INITIAL_STATE
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return INITIAL_STATE
    // Merge over INITIAL_STATE so a schema change never yields undefined fields.
    return { ...INITIAL_STATE, ...(JSON.parse(raw) as Partial<SignupState>) }
  } catch {
    return INITIAL_STATE
  }
}

type WizardContextValue = {
  state: SignupState
  patch: (payload: Partial<SignupState>) => void
  reachIndex: (index: number) => void
  reset: () => void
}

const WizardContext = createContext<WizardContextValue | null>(null)

export function WizardProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, hydrate)

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* private mode / quota — non-fatal, we just lose refresh recovery */
    }
  }, [state])

  const patch = useCallback((payload: Partial<SignupState>) => {
    dispatch({ type: 'patch', payload })
  }, [])

  const reachIndex = useCallback((index: number) => {
    dispatch({ type: 'reachIndex', payload: index })
  }, [])

  const reset = useCallback(() => {
    try {
      window.sessionStorage.removeItem(STORAGE_KEY)
    } catch {
      /* noop */
    }
    dispatch({ type: 'reset' })
  }, [])

  const value = useMemo(
    () => ({ state, patch, reachIndex, reset }),
    [state, patch, reachIndex, reset],
  )

  return <WizardContext.Provider value={value}>{children}</WizardContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useWizard() {
  const ctx = useContext(WizardContext)
  if (!ctx) throw new Error('useWizard must be used inside <WizardProvider>')
  return ctx
}