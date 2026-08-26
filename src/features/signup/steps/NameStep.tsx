import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { StepScreen } from '../StepScreen'
import { useStepNavigation } from '../useStepNavigation'
import { useWizard } from '../WizardContext'
import { nameSchema, stepFormOptions, type NameValues } from '../schemas'
import { Modal } from '@/components/ui/Modal'
import { TextField } from '@/components/ui/TextField'

export function NameStep() {
  const { state, patch } = useWizard()
  const { goNext } = useStepNavigation()
  const [confirming, setConfirming] = useState(false)

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<NameValues>({
    ...stepFormOptions,
    resolver: zodResolver(nameSchema),
    defaultValues: { name: state.name },
  })

  const name = useWatch({ control, name: 'name' }) ?? ''
  const cleaned = name.trim().replace(/\s+/g, ' ')

  // zodResolver hands back the parsed (trimmed, space-collapsed) value
  function onValid() {
    setConfirming(true)
  }

  function confirm() {
    patch({ name: cleaned })
    setConfirming(false)
    goNext()
  }

  return (
    <StepScreen
      heading={'"Name, please, for the party check!"'}
      onPrimary={handleSubmit(onValid)}
      primaryDisabled={!name.trim()}
    >
      <TextField
        {...register('name')}
        label="Name"
        autoComplete="name"
        autoCapitalize="words"
        // Deliberately no keystroke mask — SPEC §5.3 needs the digit to land so
        // "Name can't contain numbers." can fire. 80 is just a paste guard.
        maxLength={80}
        error={errors.name?.message}
        helper="This is the name shown on members and requests. Cannot be changed later."
        counter={{ value: name.length, max: 50, showFrom: 40 }}
      />

      {/* improvement #9 — the app says "cannot be changed later" and then lets
          you walk straight past it */}
      <Modal
        open={confirming}
        onClose={() => setConfirming(false)}
        title="Confirm your name"
        confirmLabel="Confirm"
        cancelLabel="Edit"
        onConfirm={confirm}
      >
        Use &ldquo;{cleaned}&rdquo; as your display name? This can&rsquo;t be changed later.
      </Modal>
    </StepScreen>
  )
}