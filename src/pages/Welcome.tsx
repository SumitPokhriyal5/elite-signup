import { ScreenShell } from '@/components/layout/ScreenShell'
import { WizardHeader } from '@/components/layout/WizardHeader'
import { useWizard } from '@/features/signup/WizardContext'

export function Welcome() {
  const { state } = useWizard()

  return (
    <ScreenShell
      header={<WizardHeader />}
      footer={
        <button
          type="button"
          className="text-btn rounded-field h-btn w-full bg-white uppercase text-black transition hover:bg-[#ededed]"
        >
          Enter Elite
        </button>
      }
    >
      <h1 className="text-heading mt-24">You&rsquo;re in{state.name ? `, ${state.name}` : ''}.</h1>
      <p className="text-helper text-fg-helper mt-4">
        Welcome to Elite — an app only for extroverts.
      </p>
    </ScreenShell>
  )
}