import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

import { ScreenShell } from '@/components/layout/ScreenShell'
import { WizardHeader } from '@/components/layout/WizardHeader'
import { Button } from '@/components/ui/Button'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { useStepNavigation } from './useStepNavigation'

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
          <Button onClick={onPrimary} disabled={primaryDisabled} loading={loading}>
            {primaryLabel}
          </Button>
          <Button variant="secondary" onClick={onSecondary ?? goBack} disabled={loading}>
            {secondaryLabel}
          </Button>
        </>
      }
    >
      {/* Announced on every step change so SR users aren't silently relocated */}
      <span aria-live="polite" className="sr-only">
        {stepNumber ? `Step ${stepNumber} of ${totalSteps}. ${heading}` : heading}
      </span>

      <h1 ref={headingRef} tabIndex={-1} className="text-heading mt-10 outline-none">
        {heading}
      </h1>

      {banner && <div className="mt-5">{banner}</div>}

      <div className="mt-8 space-y-6">{children}</div>
    </ScreenShell>
  )
}