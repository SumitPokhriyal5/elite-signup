import { useNavigate } from 'react-router-dom'

import { Stub } from './_Stub'
import { useWizard } from '@/features/signup/WizardContext'
import { ROUTES } from '@/lib/routes'

export const AgeStep = () => (
  <Stub
    heading="How many years have you been partying?"
    label="Age"
    helper="We need your age to verify you're eligible and help others know who they're connecting with."
  />
)

export const PronounsStep = () => (
  <Stub
    heading="Which pronouns feel right for you?"
    label="Pronouns"
    helper="Select the pronouns that feel right for you."
  />
)

export const InviteStep = () => {
  const navigate = useNavigate()
  const { patch } = useWizard()

  // Placeholder for the real submission in Step 13.
  function submit() {
    patch({ submissionStatus: 'success' })
    navigate(ROUTES.welcome)
  }

  return (
    <Stub
      eyebrow="Almost there"
      heading="One last thing"
      label="Enter invite code (optional)"
      helper="Enter invite code and get up to +30 HVTs!"
      primaryLabel="Sign up"
      onPrimary={submit}
    />
  )
}