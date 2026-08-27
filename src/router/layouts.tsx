import { lazy, Suspense } from 'react'
import { Outlet } from 'react-router-dom'

import { WizardProvider } from '@/features/signup/WizardContext'
import { ToastProvider } from '@/components/ui/Toast'

/* Dynamic import, so the panel is absent from the production bundle rather
   than merely unrendered. */
const DevPanel = import.meta.env.DEV
  ? lazy(() => import('@/dev/DevPanel').then((m) => ({ default: m.DevPanel })))
  : null

/** Wraps the whole app in wizard state + the toast viewport. */
export function Root() {
  return (
    <ToastProvider>
      <WizardProvider>
        <Outlet />
        {DevPanel && (
          <Suspense fallback={null}>
            <DevPanel />
          </Suspense>
        )}
      </WizardProvider>
    </ToastProvider>
  )
}