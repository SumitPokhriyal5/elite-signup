import { Navigate, useLocation, useNavigate } from 'react-router-dom'

import { ScreenShell } from '@/components/layout/ScreenShell'
import { WizardHeader } from '@/components/layout/WizardHeader'
import { Button } from '@/components/ui/Button'
import { AGE_MIN } from '@/lib/constants'
import { ROUTES } from '@/lib/routes'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

type BlockedState = { from?: string; age?: number } | null

/** Improvement #4. SPEC §5.5. */
export function Blocked() {
  const navigate = useNavigate()
  const location = useLocation()
  useDocumentTitle('Age requirement · Elite')
  const state = location.state as BlockedState

  // Reachable only by being turned away from the age step. Typing the URL
  // directly, or landing here with no history state, sends you back.
  if (state?.from !== 'age') return <Navigate to={ROUTES.age} replace />

  return (
    <ScreenShell
      header={<WizardHeader />}
      footer={
        <Button variant="secondary" onClick={() => navigate(ROUTES.age)}>
          Go back
        </Button>
      }
    >
      <h1 className="text-heading mt-16">You need to be {AGE_MIN} or older</h1>

      <p className="text-helper text-fg-helper mt-4">
        Elite is an {AGE_MIN}+ community for hosting and joining real-world parties. Come back when
        you&rsquo;re old enough — the party isn&rsquo;t going anywhere.
      </p>

      {typeof state.age === 'number' && (
        <p className="text-helper text-fg-muted mt-6">
          You told us you&rsquo;re {state.age}. If that was a typo, go back and enter it again.
        </p>
      )}
    </ScreenShell>
  )
}