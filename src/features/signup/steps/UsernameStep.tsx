import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { StepScreen } from '../StepScreen'
import { useStepNavigation } from '../useStepNavigation'
import { useWizard } from '../WizardContext'
import { useUsernameAvailability } from '../useUsernameAvailability'
import { stepFormOptions, suggestUsernames, usernameSchema, type UsernameValues } from '../schemas'
import { Spinner } from '@/components/ui/Spinner'
import { TextField } from '@/components/ui/TextField'
import { usernameMask } from '@/lib/masks'

export function UsernameStep() {
  const { state, patch } = useWizard()
  const { goNext } = useStepNavigation()

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<UsernameValues>({
    ...stepFormOptions,
    resolver: zodResolver(usernameSchema),
    defaultValues: { username: state.username },
  })

  const username = useWatch({ control, name: 'username' }) ?? ''

  // Only ask the server about structurally valid names. Independent of touched
  // state, so the check runs while typing rather than waiting for blur.
  const locallyValid = usernameSchema.safeParse({ username }).success
  const status = useUsernameAvailability(username, locallyValid)

  const registration = register('username')

  const suffix =
    status === 'checking' ? (
      <Spinner className="text-fg-muted h-4 w-4" />
    ) : status === 'available' ? (
      <span className="text-success">✓</span>
    ) : status === 'taken' ? (
      <span className="text-danger">✕</span>
    ) : undefined

  const suggestions = status === 'taken' ? suggestUsernames(username) : []

  function onValid(values: UsernameValues) {
    patch({ username: values.username })
    goNext()
  }

  return (
    <StepScreen
      heading="Create a username that fits your vibe!"
      onPrimary={handleSubmit(onValid)}
      primaryDisabled={!locallyValid || status === 'checking' || status === 'taken'}
    >
      <div>
        <TextField
          {...registration}
          onChange={(event) => {
            // Mask before RHF sees it, so state and DOM never disagree
            event.target.value = usernameMask(event.target.value)
            void registration.onChange(event)
          }}
          label="Username"
          prefix="@"
          autoComplete="username"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          maxLength={20}
          suffix={suffix}
          error={
            errors.username?.message ?? (status === 'taken' ? `@${username} is taken.` : undefined)
          }
          hint={
            status === 'available'
              ? { tone: 'success', message: `@${username} is available!` }
              : status === 'error'
                ? { tone: 'warning', message: "Couldn't check availability. You can continue." }
                : undefined
          }
          helper={
            status === 'checking'
              ? 'Checking availability…'
              : 'All your Superlatives and Invites will come your way with this name, so make it unforgettable!'
          }
        />

        {suggestions.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-error text-fg-muted">Try</span>
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() =>
                  setValue('username', suggestion, {
                    shouldValidate: true,
                    shouldTouch: true,
                  })
                }
                className="text-error border-line hover:border-fg inline-flex min-h-11 items-center rounded-full border px-3 transition-colors"
              >
                @{suggestion}
              </button>
            ))}
          </div>
        )}
      </div>
    </StepScreen>
  )
}
