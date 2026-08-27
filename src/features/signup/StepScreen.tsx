import { useEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'

import { ScreenShell } from '@/components/layout/ScreenShell'
import { WizardHeader } from '@/components/layout/WizardHeader'
import { Button } from '@/components/ui/Button'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { useStepNavigation } from './useStepNavigation'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

type StepScreenProps = {
  heading: string
  children: ReactNode
  /** Step-level error, rendered between the heading and the fields. */
  banner?: ReactNode
  primaryLabel?: string
  secondaryLabel?: string
  onPrimary: () => void
  onSecondary?: () => void
  primaryDisabled?: boolean
  loading?: boolean
  /** OTP wants focus in the first box, not on the heading. */
  focusTarget?: 'heading' | 'none'
  eyebrow?: string
}

export function StepScreen({
  heading,
  children,
  banner,
  primaryLabel = 'Next',
  secondaryLabel = 'Back',
  onPrimary,
  onSecondary,
  primaryDisabled = false,
  loading = false,
  focusTarget = 'heading',
  eyebrow = 'Getting Ready',
}: StepScreenProps) {
  const { goBack, stepNumber, stepLabel, totalSteps } = useStepNavigation()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const formId = useId()
  useDocumentTitle(`${stepLabel ?? heading} · Elite`)

  // AnimatePresence remounts on every step, so a mount effect is the step change.
  useEffect(() => {
    if (focusTarget === 'heading') headingRef.current?.focus()
  }, [focusTarget])

  return (
    <ScreenShell
      header={
        <>
          <WizardHeader eyebrow={eyebrow} />
          {stepNumber && <ProgressBar current={stepNumber} label={stepLabel ?? undefined} />}
        </>
      }
      footer={
        <>
          {/* form= associates the button with a form it isn't nested inside,
              so Enter in any field submits and the footer stays pinned */}
          <Button type="submit" form={formId} disabled={primaryDisabled} loading={loading}>
            {primaryLabel}
          </Button>
          <Button variant="secondary" onClick={onSecondary ?? goBack} disabled={loading}>
            {secondaryLabel}
          </Button>
        </>
      }
    >
      {/* Position only — the heading itself is announced by receiving focus,
          so repeating it here would double up */}
      <span aria-live="polite" className="sr-only">
        {stepNumber ? `Step ${stepNumber} of ${totalSteps}` : ''}
      </span>

      <h1 ref={headingRef} tabIndex={-1} className="text-heading mt-10 outline-none">
        {heading}
      </h1>

      {banner && <div className="mt-5">{banner}</div>}

      <form
        id={formId}
        noValidate
        onSubmit={(event) => {
          event.preventDefault()
          if (!primaryDisabled && !loading) onPrimary()
        }}
        className="mt-8 space-y-6"
      >
        {children}
      </form>
    </ScreenShell>
  )
}
