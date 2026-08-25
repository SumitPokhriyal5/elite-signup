import { useNavigate } from 'react-router-dom'

import { ScreenShell } from '@/components/layout/ScreenShell'
import { WizardHeader } from '@/components/layout/WizardHeader'

type StubProps = {
  step: string
  heading: string
  label: string
  helper: string
  primary?: string
  secondary?: string
  next?: string
  back?: string
}

export function Stub({
  step,
  heading,
  label,
  helper,
  primary = 'Next',
  secondary = 'Back',
  next,
  back,
}: StubProps) {
  const navigate = useNavigate()

  return (
    <ScreenShell
      header={<WizardHeader eyebrow="Getting Ready" />}
      footer={
        <>
          <button
            type="button"
            disabled={!next}
            onClick={() => next && navigate(next)}
            className="text-btn rounded-field h-btn disabled:text-fg-disabled w-full bg-white uppercase text-black transition hover:enabled:bg-[#ededed] disabled:border disabled:border-[#2a2a2a] disabled:bg-white/30"
          >
            {primary}
          </button>
          {back && (
            <button
              type="button"
              onClick={() => navigate(back)}
              className="text-btn rounded-field h-btn border-fg w-full border uppercase transition hover:bg-white/10"
            >
              {secondary}
            </button>
          )}
        </>
      }
    >
      <p className="text-label text-fg-muted mt-12 uppercase">{step}</p>
      <h1 className="text-heading mt-4">{heading}</h1>

      <label className="text-label text-fg-muted mt-8 block uppercase" htmlFor="stub">
        {label}
      </label>
      <input
        id="stub"
        disabled
        className="rounded-field border-line h-field text-field mt-2 w-full border bg-transparent px-4 disabled:opacity-60"
      />
      <p className="text-helper text-fg-helper mt-3">{helper}</p>
    </ScreenShell>
  )
}