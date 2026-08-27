import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { StepScreen } from '../StepScreen'
import { useWizard } from '../WizardContext'
import { useInviteValidation } from '../useInviteValidation'
import { inviteSchema, stepFormOptions, type InviteValues } from '../schemas'
import { Banner } from '@/components/ui/Banner'
import { Spinner } from '@/components/ui/Spinner'
import { TextField } from '@/components/ui/TextField'
import { useToast } from '@/components/ui/Toast'
import { MANIFESTO } from '@/lib/constants'
import { inviteMask } from '@/lib/masks'
import { ROUTES } from '@/lib/routes'
import { ApiError, mockApi } from '@/services/mockApi'

export function InviteStep() {
  const navigate = useNavigate()
  const { state, patch } = useWizard()
  const { toast } = useToast()

  const [banner, setBanner] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<InviteValues>({
    ...stepFormOptions,
    resolver: zodResolver(inviteSchema),
    defaultValues: { inviteCode: state.inviteCode },
  })

  const code = useWatch({ control, name: 'inviteCode' }) ?? ''
  const registration = register('inviteCode')

  const wellFormed = inviteSchema.safeParse({ inviteCode: code }).success && code.length > 0
  const { status, bonus } = useInviteValidation(code, wellFormed)

  async function onValid(values: InviteValues) {
    if (state.age === null) {
      // Guards make this unreachable, but the Profile type needs a number
      toast('Something went wrong. Please start again.')
      return
    }

    setBanner(null)
    setSubmitting(true)
    patch({ submissionStatus: 'submitting' })

    try {
      await mockApi.createAccount({
        email: state.email,
        newsletter: state.newsletter,
        name: state.name,
        username: state.username,
        age: state.age,
        pronouns: state.pronouns,
        inviteCode: values.inviteCode,
      })

      patch({
        inviteCode: values.inviteCode,
        inviteBonus: status === 'valid' ? bonus : 0,
        submissionStatus: 'success',
      })
      navigate(ROUTES.welcome)
    } catch (error) {
      patch({ submissionStatus: 'error' })
      if (error instanceof ApiError && error.code === 'NETWORK') toast(error.message)
      else if (error instanceof ApiError) setBanner(error.message)
      else setBanner('We couldn\u2019t create your account. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const submit = handleSubmit(onValid)

  const hint =
    status === 'invalid'
      ? {
          tone: 'warning' as const,
          message: "That code isn't valid. You can still sign up without one.",
        }
      : status === 'expired'
        ? {
            tone: 'warning' as const,
            message: 'This code has expired. You can still sign up without one.',
          }
        : status === 'error'
          ? {
              tone: 'warning' as const,
              message: "Couldn't check that code. You can still sign up.",
            }
          : undefined

  const failed = state.submissionStatus === 'error'
  return (
    <StepScreen
      eyebrow="Almost there"
      heading="One last thing"
      banner={
        banner ? (
          <Banner action={{ label: 'Retry', onClick: () => void submit() }}>{banner}</Banner>
        ) : undefined
      }
      primaryLabel={failed ? 'Try again' : 'Sign up'}
      onPrimary={submit}
      primaryDisabled={status === 'checking'}
      loading={submitting}
    >
      <div className="text-manifesto space-y-1 uppercase">
        {MANIFESTO.map(([before, accent, after]) => (
          <p key={accent}>
            {before}
            <span className="text-accent">{accent}</span>
            {after}
          </p>
        ))}
      </div>

      <div>
        <TextField
          {...registration}
          onChange={(event) => {
            event.target.value = inviteMask(event.target.value)
            void registration.onChange(event)
          }}
          label="Enter invite code (optional)"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          maxLength={10}
          suffix={status === 'checking' ? <Spinner className="text-fg-muted h-4 w-4" /> : undefined}
          error={errors.inviteCode?.message}
          hint={hint}
          helper="Enter invite code and get up to +30 HVTs!"
        />

        {status === 'valid' && (
          <p className="text-error text-success border-success/40 bg-success/10 rounded-field animate-fade-up mt-3 inline-block border px-3 py-2">
            ✓ +{bonus} Honorary Vibe Tokens unlocked
          </p>
        )}
      </div>
    </StepScreen>
  )
}
