import { useState } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { StepScreen } from '../StepScreen'
import { useStepNavigation } from '../useStepNavigation'
import { useWizard } from '../WizardContext'
import { emailSchema, stepFormOptions, type EmailValues } from '../schemas'
import { Banner } from '@/components/ui/Banner'
import { Checkbox } from '@/components/ui/Checkbox'
import { TextField } from '@/components/ui/TextField'
import { useToast } from '@/components/ui/Toast'
import { ApiError, mockApi } from '@/services/mockApi'

export function EmailStep() {
  const { state, patch } = useWizard()
  const { goNext, goBack } = useStepNavigation()
  const { toast } = useToast()

  const [banner, setBanner] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

    const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<EmailValues>({
    ...stepFormOptions,
    resolver: zodResolver(emailSchema),
    defaultValues: { email: state.email, newsletter: state.newsletter },
  })

  const email = useWatch({ control, name: 'email' })

  async function onSubmit(values: EmailValues) {
    setBanner(null)
    setSubmitting(true)
    try {
      const { sentTo } = await mockApi.requestOtp(values.email)
      patch({ email: sentTo, newsletter: values.newsletter, emailVerified: false })
      goNext()
    } catch (error) {
      if (error instanceof ApiError) {
        // Recoverable and tied to this field -> banner. Transient -> toast.
        if (error.code === 'CONFLICT' || error.code === 'RATE_LIMIT') setBanner(error.message)
        else toast(error.message)
      } else {
        toast('Something went wrong. Please try again.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <StepScreen
      eyebrow=""
      heading="Enter your email"
      banner={banner ? <Banner>{banner}</Banner> : undefined}
      primaryLabel="Proceed"
      onPrimary={handleSubmit(onSubmit)}
      onSecondary={goBack}
      primaryDisabled={!email?.trim()}
      loading={submitting}
    >
      <TextField
        {...register('email')}
        label="Email"
        placeholder="EMAIL"
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        maxLength={254}
        error={errors.email?.message}
        helper="We'll send a 6-digit code to confirm it's you."
      />

      {/* improvement #7 — the app puts PROCEED above this checkbox, so the
          decision came after its own submit control */}
      <Controller
        control={control}
        name="newsletter"
        render={({ field }) => (
          <Checkbox
            checked={field.value}
            onChange={(e) => field.onChange(e.target.checked)}
            onBlur={field.onBlur}
            name={field.name}
            label="I'd like to subscribe to your newsletter"
          />
        )}
      />
    </StepScreen>
  )
}