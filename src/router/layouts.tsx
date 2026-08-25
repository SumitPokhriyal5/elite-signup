import { Outlet } from 'react-router-dom'

import { WizardProvider } from '@/features/signup/WizardContext'
import { ToastProvider } from '@/components/ui/Toast'
import { SplitLayout } from '@/components/layout/SplitLayout'
import { RequireFlow } from './guards'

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

/** Every screen except the splash: split layout on lg+, flow guard always. */
export function Framed() {
  return (
    <SplitLayout>
      <RequireFlow>
        <Outlet />
      </RequireFlow>
    </SplitLayout>
  )
}