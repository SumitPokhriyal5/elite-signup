import { Outlet } from 'react-router-dom'

import { WizardProvider } from '@/features/signup/WizardContext'
import { ToastProvider } from '@/components/ui/Toast'

/** Wraps the whole app in wizard state + the toast viewport. */
export function Root() {
  return (
    <ToastProvider>
      <WizardProvider>
        <Outlet />
      </WizardProvider>
    </ToastProvider>
  )
}