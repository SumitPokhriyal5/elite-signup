import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { ScreenShell } from '@/components/layout/ScreenShell'
import { WizardHeader } from '@/components/layout/WizardHeader'
import { Button } from '@/components/ui/Button'
import { Checkbox } from '@/components/ui/Checkbox'
import { Modal } from '@/components/ui/Modal'
import { useScrolledToEnd } from '@/hooks/useScrolledToEnd'
import { useWizard } from '@/features/signup/WizardContext'
import { TERMS_BODY } from '@/lib/constants'
import { TERMS_SECTIONS } from '@/lib/terms'
import { FLOW_ORDER, ROUTES } from '@/lib/routes'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export function Terms() {
  const navigate = useNavigate()
  const { state, patch, reachIndex } = useWizard()
  useDocumentTitle('Terms and Conditions · Elite')

  const [checked, setChecked] = useState(state.termsAccepted)
  const [showFull, setShowFull] = useState(false)
  const { ref, atEnd, reachedEnd } = useScrolledToEnd<HTMLDivElement>()

  // Returning to this screen after accepting shouldn't make you re-read it.
  const canAccept = state.termsAccepted || (reachedEnd && checked)

  const [before, after] = TERMS_BODY.split('{PARTY}')

  const gateHint = !reachedEnd
    ? 'Scroll to the end to continue'
    : !checked
      ? 'To proceed, accept Terms and Conditions'
      : null

  function accept() {
    patch({ termsAccepted: true })
    reachIndex(FLOW_ORDER.indexOf(ROUTES.email))
    navigate(ROUTES.email)
  }

  return (
    <ScreenShell
      header={<WizardHeader />}
      footer={
        <>
          <Checkbox
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            label="I've read and agree to the Terms and Conditions"
          />

          {/* App's original line, repurposed to explain what's still missing */}
          <p className="text-helper text-fg-muted min-h-[1.4em]" aria-live="polite">
            {gateHint}
          </p>

          <Button onClick={accept} disabled={!canAccept}>
            Accept
          </Button>
        </>
      }
    >
      <div className="relative mt-12">
        <div
          ref={ref}
          tabIndex={0}
          role="region"
          aria-label="Terms summary"
          className="max-h-[46vh] overflow-y-auto overscroll-contain pr-1 md:max-h-[40vh]"
          style={{
            // Fade the tail while there's more to read — a solid overlay would
            // sit on the card background and look like a band.
            maskImage: atEnd ? undefined : 'linear-gradient(to bottom, #000 78%, transparent 100%)',
            WebkitMaskImage: atEnd
              ? undefined
              : 'linear-gradient(to bottom, #000 78%, transparent 100%)',
          }}
        >
          <p className="text-manifesto uppercase">
            {before}
            <span className="text-accent">PARTY</span>
            {after}
          </p>
        </div>

        {!reachedEnd && (
          <p className="text-label text-fg-muted animate-fade-up mt-3 uppercase">
            ↓ Scroll to continue
          </p>
        )}
      </div>

      <Button
        variant="ghost"
        fullWidth={false}
        onClick={() => setShowFull(true)}
        className="mt-6 normal-case"
      >
        Read the full Terms and Conditions
      </Button>

      <Modal
        open={showFull}
        onClose={() => setShowFull(false)}
        title="Terms and Conditions"
        cancelLabel="Close"
      >
        <div className="max-h-[55vh] space-y-5 overflow-y-auto pr-2 text-left">
          {TERMS_SECTIONS.map((section) => (
            <div key={section.heading}>
              <h3 className="text-fg text-helper font-semibold">{section.heading}</h3>
              <p className="text-helper text-fg-helper mt-1">{section.body}</p>
            </div>
          ))}
        </div>
      </Modal>
    </ScreenShell>
  )
}
