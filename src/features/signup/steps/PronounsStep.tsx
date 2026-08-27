import { useState } from 'react'

import { StepScreen } from '../StepScreen'
import { useStepNavigation } from '../useStepNavigation'
import { useWizard } from '../WizardContext'
import {
  customPronounSchema,
  EXCLUSIVE_PRONOUNS,
  MAX_PRONOUNS,
  PRONOUN_OPTIONS,
  pronounsSchema,
} from '../schemas'
import { ChipSelect } from '@/components/ui/ChipSelect'
import { useToast } from '@/components/ui/Toast'

export function PronounsStep() {
  const { state, patch } = useWizard()
  const { goNext } = useStepNavigation()
  const { toast } = useToast()

  const [pronouns, setPronouns] = useState<string[]>(state.pronouns)
  const [error, setError] = useState<string | null>(null)

  function validateCustom(value: string) {
    const result = customPronounSchema.safeParse(value)
    return result.success ? null : (result.error.issues[0]?.message ?? 'Invalid value.')
  }

  function next() {
    const result = pronounsSchema.safeParse({ pronouns })
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? 'Please pick at least one option.')
      return
    }
    patch({ pronouns })
    goNext()
  }

  return (
    <StepScreen
      heading="Which pronouns feel right for you?"
      onPrimary={next}
      primaryDisabled={pronouns.length === 0}
    >
      <div>
        <span className="text-label text-fg-muted uppercase">Pronouns</span>

        <div className="mt-3">
          {/* improvement #3 — the app's helper says "Select", but ships a
              free-text box. Chips make the copy true and the data usable. */}
          <ChipSelect
            label="Pronouns"
            options={PRONOUN_OPTIONS}
            value={pronouns}
            onChange={(next) => {
              setPronouns(next)
              if (error) setError(null)
            }}
            max={MAX_PRONOUNS}
            exclusive={EXCLUSIVE_PRONOUNS}
            allowCustom
            validateCustom={validateCustom}
            onLimit={() => toast(`You can pick up to ${MAX_PRONOUNS}.`)}
          />
        </div>

        <div className="mt-3" aria-live="polite">
          {error ? (
            <p className="text-error text-danger animate-fade-up">{error}</p>
          ) : (
            <p className="text-helper text-fg-helper">
              Select the pronouns that feel right for you. Pick up to {MAX_PRONOUNS}, or add your
              own.
            </p>
          )}
        </div>
      </div>
    </StepScreen>
  )
}