import { useNavigate } from 'react-router-dom'

import { ScreenShell } from '@/components/layout/ScreenShell'
import { WizardHeader } from '@/components/layout/WizardHeader'
import { useWizard } from '@/features/signup/WizardContext'
import { TERMS_BODY } from '@/lib/constants'
import { FLOW_ORDER, ROUTES } from '@/lib/routes'

export function Terms() {
  const navigate = useNavigate()
  const { patch, reachIndex } = useWizard()

  const [before, after] = TERMS_BODY.split('{PARTY}')

  function accept() {
    patch({ termsAccepted: true })
    reachIndex(FLOW_ORDER.indexOf(ROUTES.email))
    navigate(ROUTES.email)
  }

  return (
    <ScreenShell
      header={<WizardHeader />}
      footer={
        <>
          <p className="text-helper text-fg-muted">
            To proceed, accept <span className="text-fg">Terms and Conditions</span>
          </p>
          <button
            type="button"
            onClick={accept}
            className="text-btn rounded-field h-btn w-full bg-white uppercase text-black transition hover:bg-[#ededed]"
          >
            Accept
          </button>
        </>
      }
    >
      <p className="text-manifesto mt-16 uppercase">
        {before}
        <span className="text-accent">PARTY</span>
        {after}
      </p>
    </ScreenShell>
  )
}