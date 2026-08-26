import { StepScreen } from '@/features/signup/StepScreen'
import { useStepNavigation } from '@/features/signup/useStepNavigation'

type StubProps = {
  heading: string
  label: string
  helper: string
  primaryLabel?: string
  secondaryLabel?: string
  eyebrow?: string
  onPrimary?: () => void
}

export function Stub({
  heading,
  label,
  helper,
  primaryLabel,
  secondaryLabel,
  eyebrow,
  onPrimary,
}: StubProps) {
  const { goNext } = useStepNavigation()

  return (
    <StepScreen
      heading={heading}
      primaryLabel={primaryLabel}
      secondaryLabel={secondaryLabel}
      eyebrow={eyebrow}
      onPrimary={onPrimary ?? goNext}
    >
      <div>
        <label className="text-label text-fg-muted uppercase" htmlFor="stub">
          {label}
        </label>
        <input
          id="stub"
          disabled
          className="rounded-field border-line h-field text-field mt-2 w-full border bg-transparent px-4 disabled:opacity-60"
        />
        <p className="text-helper text-fg-helper mt-3">{helper}</p>
      </div>
    </StepScreen>
  )
}