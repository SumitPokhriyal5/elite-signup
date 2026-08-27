import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'

import { cn } from '@/lib/cn'

type ToastKind = 'error' | 'success' | 'info'
type Toast = { id: number; kind: ToastKind; message: string }

type ToastContextValue = {
  toast: (message: string, kind?: ToastKind) => void
  dismiss: (id: number) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

const TONE: Record<ToastKind, string> = {
  error: 'border-danger/50 bg-raised text-danger',
  success: 'border-success/50 bg-raised text-success',
  info: 'border-line bg-raised text-fg',
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const nextId = useRef(0)

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const toast = useCallback(
    (message: string, kind: ToastKind = 'error') => {
      const id = nextId.current++
      setToasts((prev) => [...prev, { id, kind, message }].slice(-3))
      window.setTimeout(() => dismiss(id), 5000)
    },
    [dismiss],
  )

  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss])

  return (
    <ToastContext.Provider value={value}>
      {children}
      {createPortal(
        <div
          aria-live="assertive"
          aria-atomic="false"
          className="pointer-events-none fixed inset-x-4 top-4 z-50 flex flex-col items-center gap-2 sm:inset-x-auto sm:right-6 sm:items-end"
        >
          {toasts.map((t) => (
            <div
              key={t.id}
              className={cn(
                'rounded-field animate-fade-up pointer-events-auto flex w-full max-w-sm items-start gap-3 border px-4 py-3 shadow-lg',
                TONE[t.kind],
              )}
            >
              <span className="text-helper flex-1">{t.message}</span>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                aria-label="Dismiss"
                className="text-fg-muted hover:text-fg shrink-0 leading-none"
              >
                ✕
              </button>
            </div>
          ))}
        </div>,
        document.body,
      )}
    </ToastContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>')
  return ctx
}
