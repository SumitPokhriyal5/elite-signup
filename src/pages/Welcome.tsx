import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'

import { ScreenShell } from '@/components/layout/ScreenShell'
import { WizardHeader } from '@/components/layout/WizardHeader'
import { Button } from '@/components/ui/Button'
import { Confetti } from '@/components/ui/Confetti'
import { Modal } from '@/components/ui/Modal'
import { useWizard } from '@/features/signup/WizardContext'
import { BASE_HVT, SPLASH_SEEN_KEY } from '@/lib/constants'
import { ROUTES } from '@/lib/routes'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

function SuccessMark() {
  const reduced = useReducedMotion()

  return (
    <svg viewBox="0 0 52 52" className="h-20 w-20" role="img" aria-label="Success">
      <circle
        cx="26"
        cy="26"
        r="24"
        fill="none"
        strokeWidth="2"
        className="text-success/30 origin-center"
        stroke="currentColor"
        style={reduced ? undefined : { animation: 'ring-pop 420ms cubic-bezier(.22,1,.36,1)' }}
      />
      <path
        d="M14 27l8 8 16-16"
        fill="none"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
        className="text-success"
        style={
          reduced
            ? undefined
            : {
                strokeDasharray: 48,
                strokeDashoffset: 48,
                animation: 'check-draw 520ms 260ms cubic-bezier(.22,1,.36,1) forwards',
              }
        }
      />
    </svg>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5">
      <dt className="text-label text-fg-muted uppercase">{label}</dt>
      <dd className="text-helper text-fg truncate text-right">{value}</dd>
    </div>
  )
}

export function Welcome() {
  const navigate = useNavigate()
  const { state, reset } = useWizard()
  const [showApp, setShowApp] = useState(false)
  useDocumentTitle("You're in · Elite")

  const tokens = BASE_HVT + state.inviteBonus

  function startOver() {
    reset()
    try {
      window.sessionStorage.removeItem(SPLASH_SEEN_KEY)
    } catch {
      /* noop */
    }
    navigate(ROUTES.splash)
  }

  return (
    <>
      <Confetti />

      <ScreenShell
        header={<WizardHeader />}
        footer={
          <>
            <Button onClick={() => setShowApp(true)}>Enter Elite</Button>
            <Button variant="ghost" fullWidth={false} onClick={startOver} className="normal-case">
              Start over
            </Button>
          </>
        }
      >
        <div className="mt-10 flex flex-col items-center text-center">
          <SuccessMark />

          <h1 className="text-heading mt-6" tabIndex={-1}>
            You&rsquo;re in{state.name ? `, ${state.name.split(' ')[0]}` : ''}.
          </h1>
          <p className="text-helper text-fg-helper mt-3">
            Welcome to Elite — an app only for extroverts.
          </p>
        </div>

        <dl className="border-line-subtle rounded-card divide-line-subtle mt-8 divide-y border px-4">
          <SummaryRow label="Name" value={state.name || '—'} />
          <SummaryRow label="Username" value={state.username ? `@${state.username}` : '—'} />
          <SummaryRow label="Age" value={state.age === null ? '—' : String(state.age)} />
          <SummaryRow label="Pronouns" value={state.pronouns.join(' · ') || '—'} />
          <SummaryRow label="Email" value={state.email || '—'} />
        </dl>

        <div className="border-accent/40 bg-accent/10 rounded-card mt-4 flex items-baseline justify-between gap-4 border px-4 py-3">
          <span className="text-label text-accent uppercase">Honorary Vibe Tokens</span>
          <span className="text-fg text-lg font-semibold">
            {tokens}
            {state.inviteBonus > 0 && (
              <span className="text-error text-success ml-2 align-middle">
                +{state.inviteBonus} invite
              </span>
            )}
          </span>
        </div>

        <Modal
          open={showApp}
          onClose={() => setShowApp(false)}
          title="End of the flow"
          cancelLabel="Close"
        >
          This is where the main app would load. The brief scopes this exercise to the signup
          wizard, so there&rsquo;s nothing behind this door — the account was created against a mock
          service, not a real backend.
        </Modal>
      </ScreenShell>
    </>
  )
}