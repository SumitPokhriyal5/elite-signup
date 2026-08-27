import { useEffect, useState } from 'react'

import { StepScreen } from '../StepScreen'
import { useStepNavigation } from '../useStepNavigation'
import { useWizard } from '../WizardContext'
import { Banner } from '@/components/ui/Banner'
import { OtpInput } from '@/components/ui/OtpInput'
import { useToast } from '@/components/ui/Toast'
import { formatCountdown, useCountdown } from '@/hooks/useCountdown'
import { TIMING } from '@/lib/constants'
import { ApiError, VALID_OTP, mockApi } from '@/services/mockApi'

const MAX_RESENDS = 3

export function OtpStep() {
  const { state, patch } = useWizard()
  const { goNext, goBack } = useStepNavigation()
  const { toast } = useToast()

  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [shake, setShake] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [resends, setResends] = useState(0)
  const [verifying, setVerifying] = useState(false)
  const [resending, setResending] = useState(false)

  const cooldown = useCountdown()
  const expiry = useCountdown()
  const lockout = useCountdown()

  const { start: startCooldown } = cooldown
  const { start: startExpiry } = expiry

  useEffect(() => {
    startCooldown(TIMING.otpResendCooldownMs)
    startExpiry(TIMING.otpExpiryMs)
  }, [startCooldown, startExpiry])

  const expired = expiry.finished
  const locked = lockout.active
  const disabled = verifying || locked || expired

  function triggerShake() {
    setShake(false)
    requestAnimationFrame(() => setShake(true))
  }

  async function verify(candidate = code) {
    if (candidate.length !== 6 || disabled) return

    setError(null)
    setVerifying(true)
    try {
      await mockApi.verifyOtp(candidate)
      patch({ emailVerified: true })
      goNext()
    } catch (err) {
      // A dropped connection isn't a wrong guess — don't burn an attempt for it
      if (err instanceof ApiError && err.code !== 'INVALID') {
        toast(err.message)
        return
      }

      const used = attempts + 1
      setAttempts(used)
      setCode('')
      triggerShake()

      if (used >= TIMING.otpMaxAttempts) {
        lockout.start(TIMING.otpLockoutMs)
      } else {
        const left = TIMING.otpMaxAttempts - used
        setError(`Incorrect code. ${left} attempt${left === 1 ? '' : 's'} remaining.`)
      }
    } finally {
      setVerifying(false)
    }
  }

  async function resend() {
    if (cooldown.active || resends >= MAX_RESENDS || resending) return

    setResending(true)
    try {
      await mockApi.requestOtp(state.email)
      setResends((n) => n + 1)
      setCode('')
      setAttempts(0)
      setError(null)
      lockout.stop()
      cooldown.start(TIMING.otpResendCooldownMs)
      expiry.start(TIMING.otpExpiryMs)
      toast('A new code is on its way.', 'success')
    } catch (err) {
      toast(err instanceof ApiError ? err.message : 'Could not resend. Try again.')
    } finally {
      setResending(false)
    }
  }

  const resendLabel = resending
    ? 'Sending…'
    : cooldown.active
      ? `Resend in ${formatCountdown(cooldown.msLeft)}`
      : resends >= MAX_RESENDS
        ? 'Resend limit reached'
        : 'Resend OTP'

  const banner = locked ? (
    <Banner variant="warning">
      Too many attempts. Try again in {formatCountdown(lockout.msLeft)}.
    </Banner>
  ) : expired ? (
    <Banner variant="warning">This code has expired. Request a new one.</Banner>
  ) : undefined

  return (
    <StepScreen
      eyebrow=""
      heading="Enter OTP"
      banner={banner}
      primaryLabel="Verify"
      secondaryLabel="Go back"
      onPrimary={() => verify()}
      onSecondary={goBack}
      primaryDisabled={code.length !== 6 || locked || expired}
      loading={verifying}
      focusTarget="none"
    >
      {/* improvement #5 — the app puts this line BELOW the buttons, where it
          can't help anyone who mistyped their address */}
      <p className="text-helper text-fg-helper">
        A 6-digit code was sent to <span className="text-fg">{state.email}</span>.{' '}
        <button
          type="button"
          onClick={goBack}
          className="text-accent inline-flex min-h-11 items-center px-1 underline underline-offset-4"
        >
          Change
        </button>
      </p>

      <div>
        <OtpInput
          value={code}
          onChange={(next) => {
            setCode(next)
            if (error) setError(null)
          }}
          onComplete={(next) => verify(next)}
          disabled={disabled}
          error={Boolean(error)}
          shake={shake}
        />

        <div className="mt-3 flex items-start justify-between gap-4">
          <p className="text-error min-h-[1.4em] flex-1" aria-live="polite">
            {error && <span className="text-danger">{error}</span>}
            {!error && expiry.active && (
              <span className={expiry.msLeft < 60_000 ? 'text-warning' : 'text-fg-muted'}>
                Code expires in {formatCountdown(expiry.msLeft)}
              </span>
            )}
          </p>

          <button
            type="button"
            onClick={resend}
            disabled={cooldown.active || resends >= MAX_RESENDS || resending}
            className="text-error text-fg-muted enabled:hover:text-fg inline-flex min-h-11 shrink-0 items-center underline underline-offset-4 disabled:no-underline"
          >
            {resendLabel}
          </button>
        </div>
      </div>

      {import.meta.env.DEV && (
        <p className="text-error text-fg-disabled">Dev: the valid code is {VALID_OTP}</p>
      )}
    </StepScreen>
  )
}
