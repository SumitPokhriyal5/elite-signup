import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useWizard } from '@/features/signup/WizardContext'
import type { SignupState } from '@/features/signup/types'
import { cn } from '@/lib/cn'
import { SPLASH_SEEN_KEY } from '@/lib/constants'
import { FLOW_ORDER, ROUTES } from '@/lib/routes'
import { devControls, VALID_OTP, type ForcedFailure } from '@/services/mockApi'

/* Dev-only control surface. Lazily imported from Root so it never reaches the
   production bundle. Ctrl+Shift+D toggles it. */

const FAILURES: { value: ForcedFailure; label: string }[] = [
  { value: null, label: 'None' },
  { value: 'network', label: 'Network' },
  { value: 'server', label: 'Server 500' },
  { value: 'rate_limit', label: 'Rate limit' },
  { value: 'conflict', label: 'Conflict' },
]

const SAMPLE = {
  email: 'aaryan@elite.test',
  name: 'Aaryan Tripathi',
  username: 'aaryan',
  age: 24,
  pronouns: ['He/Him'],
}

const JUMPS = [
  { label: 'Terms', index: 0 },
  { label: 'Email', index: 1 },
  { label: 'OTP', index: 2 },
  { label: 'Name', index: 3 },
  { label: 'Username', index: 4 },
  { label: 'Age', index: 5 },
  { label: 'Pronouns', index: 6 },
  { label: 'Invite', index: 7 },
]

export function DevPanel() {
  const navigate = useNavigate()
  const { state, patch, reset } = useWizard()

  const [open, setOpen] = useState(false)
  const [failure, setFailure] = useState<ForcedFailure>(devControls.getForcedFailure())
  const [slow, setSlow] = useState(devControls.isSlowMode())

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 'd') {
        event.preventDefault()
        setOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  function chooseFailure(value: ForcedFailure) {
    devControls.setForcedFailure(value)
    setFailure(value)
  }

  function toggleSlow() {
    const next = !slow
    devControls.setSlowMode(next)
    setSlow(next)
  }

  /** Fill exactly enough state to satisfy the route guards for this index. */
  function jumpTo(index: number) {
    const next: Partial<SignupState> = { furthestIndex: index, submissionStatus: 'idle' }

    if (index >= 1) next.termsAccepted = true
    if (index >= 2) next.email = state.email || SAMPLE.email
    if (index >= 3) next.emailVerified = true
    if (index >= 4) next.name = state.name || SAMPLE.name
    if (index >= 5) next.username = state.username || SAMPLE.username
    if (index >= 6) next.age = state.age ?? SAMPLE.age
    if (index >= 7) next.pronouns = state.pronouns.length ? state.pronouns : SAMPLE.pronouns

    patch(next)
    navigate(FLOW_ORDER[index])
  }

  function jumpToWelcome() {
    patch({
      termsAccepted: true,
      email: state.email || SAMPLE.email,
      emailVerified: true,
      name: state.name || SAMPLE.name,
      username: state.username || SAMPLE.username,
      age: state.age ?? SAMPLE.age,
      pronouns: state.pronouns.length ? state.pronouns : SAMPLE.pronouns,
      inviteBonus: state.inviteBonus || 30,
      furthestIndex: FLOW_ORDER.length - 1,
      submissionStatus: 'success',
    })
    navigate(ROUTES.welcome)
  }

  function hardReset() {
    devControls.reset()
    setFailure(null)
    setSlow(false)
    reset()
    try {
      window.sessionStorage.removeItem(SPLASH_SEEN_KEY)
    } catch {
      /* noop */
    }
    navigate(ROUTES.splash)
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        title="Dev panel (Ctrl+Shift+D)"
        className={cn(
          'fixed bottom-4 right-4 z-40 rounded-full border px-3 py-2 text-[11px] font-semibold uppercase tracking-widest',
          failure || slow
            ? 'border-warning bg-warning/20 text-warning'
            : 'border-line bg-raised text-fg-muted',
        )}
      >
        Dev{failure ? ` · ${failure}` : ''}
        {slow ? ' · slow' : ''}
      </button>
    )
  }

  return (
    <aside className="border-line bg-raised fixed bottom-4 right-4 z-40 max-h-[80dvh] w-76 overflow-y-auto rounded-xl border p-4 text-[12px] shadow-2xl">
      <header className="flex items-center justify-between">
        <span className="text-fg font-semibold uppercase tracking-widest">Dev panel</span>
        <button type="button" onClick={() => setOpen(false)} className="text-fg-muted hover:text-fg">
          ✕
        </button>
      </header>

      <Section title="Force failure">
        <div className="flex flex-wrap gap-1.5">
          {FAILURES.map((f) => (
            <Chip
              key={f.label}
              active={failure === f.value}
              onClick={() => chooseFailure(f.value)}
              label={f.label}
            />
          ))}
        </div>
      </Section>

      <Section title="Latency">
        <Chip active={slow} onClick={toggleSlow} label={slow ? 'Slow mode ON (5×)' : 'Slow mode off'} />
      </Section>

      <Section title="Jump to step">
        <div className="flex flex-wrap gap-1.5">
          {JUMPS.map((j) => (
            <Chip key={j.label} onClick={() => jumpTo(j.index)} label={j.label} />
          ))}
          <Chip
            onClick={() => navigate(ROUTES.blocked, { state: { from: 'age', age: 15 } })}
            label="Blocked"
          />
          <Chip onClick={jumpToWelcome} label="Welcome" />
        </div>
      </Section>

      <Section title="Fixtures">
        <dl className="text-fg-muted space-y-1">
          <Row k="OTP" v={VALID_OTP} />
          <Row k="Registered" v="taken@elite.test" />
          <Row k="Broken" v="error@elite.test" />
          <Row k="Taken users" v="vaibhav, himanshusoni, test" />
          <Row k="Invites" v="PARTY30, VIBE20, ELITE10" />
          <Row k="Expired" v="EXPIRED1" />
        </dl>
      </Section>

      <Section title="State">
        <dl className="text-fg-muted space-y-1">
          <Row k="email" v={state.email || '—'} />
          <Row k="verified" v={String(state.emailVerified)} />
          <Row k="name" v={state.name || '—'} />
          <Row k="username" v={state.username || '—'} />
          <Row k="age" v={state.age === null ? '—' : String(state.age)} />
          <Row k="pronouns" v={state.pronouns.join(', ') || '—'} />
          <Row k="invite" v={state.inviteCode || '—'} />
          <Row k="bonus" v={String(state.inviteBonus)} />
          <Row k="furthest" v={String(state.furthestIndex)} />
          <Row k="status" v={state.submissionStatus} />
        </dl>
      </Section>

      <button
        type="button"
        onClick={hardReset}
        className="border-danger/50 text-danger hover:bg-danger/10 mt-4 w-full rounded-lg border py-2 font-semibold uppercase tracking-widest"
      >
        Reset everything
      </button>
    </aside>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-line-subtle mt-4 border-t pt-3">
      <h3 className="text-fg-disabled mb-2 uppercase tracking-widest">{title}</h3>
      {children}
    </section>
  )
}

function Chip({
  label,
  active = false,
  onClick,
}: {
  label: string
  active?: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'rounded-full border px-2.5 py-1 transition-colors',
        active ? 'border-fg bg-white text-black' : 'border-line text-fg-muted hover:border-fg hover:text-fg',
      )}
    >
      {label}
    </button>
  )
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="shrink-0">{k}</dt>
      <dd className="text-fg truncate text-right">{v}</dd>
    </div>
  )
}