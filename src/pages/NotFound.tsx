import { Link } from 'react-router-dom'

import { ScreenShell } from '@/components/layout/ScreenShell'
import { WizardHeader } from '@/components/layout/WizardHeader'
import { ROUTES } from '@/lib/routes'

export function NotFound() {
  return (
    <ScreenShell header={<WizardHeader />}>
      <h1 className="text-heading mt-24">Nothing here.</h1>
      <p className="text-helper text-fg-helper mt-4">
        That page doesn&rsquo;t exist.{' '}
        <Link to={ROUTES.splash} className="text-accent underline">
          Back to the start
        </Link>
        .
      </p>
    </ScreenShell>
  )
}