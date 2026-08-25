import { Outlet } from 'react-router-dom'

import { WizardProvider } from '@/features/signup/WizardContext'
import { SplitLayout } from '@/components/layout/SplitLayout'
import { RequireFlow } from './guards'

/** Wraps the whole app in wizard state. */
export function Root() {
  return (
    <WizardProvider>
      <Outlet />
    </WizardProvider>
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