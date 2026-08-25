import { useNavigate } from 'react-router-dom'

import { ScreenShell } from '@/components/layout/ScreenShell'
import { WizardHeader } from '@/components/layout/WizardHeader'
import { ROUTES } from '@/lib/routes'

/** Improvement #4 — the app silently accepts any age. SPEC.md §5.5. */
export function Blocked() {
  const navigate = useNavigate()

  return (
    <ScreenShell
      header={<WizardHeader />}
      footer={
        <button
          type="button"
          onClick={() => navigate(ROUTES.age)}
          className="text-btn rounded-field h-btn border-fg w-full border uppercase transition hover:bg-white/10"
        >
          Go back
        </button>
      }
    >
      <h1 className="text-heading mt-24">You need to be 18 or older</h1>
      <p className="text-helper text-fg-helper mt-4">
        Elite is an 18+ community for hosting and joining real-world parties. Come back when
        you&rsquo;re old enough — the party isn&rsquo;t going anywhere.
      </p>
    </ScreenShell>
  )
}