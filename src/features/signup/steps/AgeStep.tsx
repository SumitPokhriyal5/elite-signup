import { useNavigate } from 'react-router-dom'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { StepScreen } from '../StepScreen'
import { useStepNavigation } from '../useStepNavigation'
import { useWizard } from '../WizardContext'
import { ageSchema, isUnderage, stepFormOptions, type AgeValues } from '../schemas'
import { TextField } from '@/components/ui/TextField'
import { digitsOnly } from '@/lib/masks'
import { AGE_MIN } from '@/lib/constants'
import { ROUTES } from '@/lib/routes'

export function AgeStep() {
  const navigate = useNavigate()
  const { state, patch } = useWizard()
  const { goNext } = useStepNavigation()

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<AgeValues>({
    ...stepFormOptions,
    resolver: zodResolver(ageSchema),
    defaultValues: { age: state.age ? String(state.age) : '' },
  })

  const age = useWatch({ control, name: 'age' }) ?? ''
  const registration = register('age')

  const parsed = ageSchema.safeParse({ age })
  const numeric = Number(age)
  const showCaption = parsed.success && numeric >= AGE_MIN

  function onValid(values: AgeValues) {
    const value = Number(values.age)

    // improvement #4 — the app accepts any number silently. An inline error
    // would just invite editing the digit, so this is a routed hard stop.
    if (isUnderage(value)) {
      patch({ age: null })
      navigate(ROUTES.blocked, { state: { from: 'age', age: value } })
      return
    }

    patch({ age: value })
    goNext()
  }

  return (
    <StepScreen
      heading="How many years have you been partying?"
      onPrimary={handleSubmit(onValid)}
      primaryDisabled={!age.trim()}
    >
      <TextField
        {...registration}
        onChange={(event) => {
          // Non-numeric keystrokes never land — SPEC §5.5
          event.target.value = digitsOnly(event.target.value)
          void registration.onChange(event)
        }}
        label="Age"
        inputMode="numeric"
        pattern="[0-9]*"
        autoComplete="off"
        maxLength={3}
        error={errors.age?.message}
        hint={
          showCaption
            ? { tone: 'success', message: `You'll appear as ${numeric} to others.` }
            : undefined
        }
        helper="We need your age to verify you're eligible and help others know who they're connecting with."
      />
    </StepScreen>
  )
}