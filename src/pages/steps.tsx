import { useNavigate } from 'react-router-dom'

import { Stub } from './_Stub'
import { useWizard } from '@/features/signup/WizardContext'
import { ROUTES } from '@/lib/routes'

export const EmailStep = () => (
  <Stub
    eyebrow=""
    heading="Enter your email"
    label="Email"
    helper="We'll send a 6-digit code to confirm it's you."
    primaryLabel="Proceed"
  />
)

export const OtpStep = () => (
  <Stub
    eyebrow=""
    heading="Enter OTP"
    label="Code"
    helper="A 6-digit code was sent to your email."
    primaryLabel="Verify"
    secondaryLabel="Go back"
  />
)

export const NameStep = () => (
  <Stub
    heading={'"Name, please, for the party check!"'}
    label="Name"
    helper="This is the name shown on members and requests. Cannot be changed later."
  />
)

export const UsernameStep = () => (
  <Stub
    heading="Create a username that fits your vibe!"
    label="Username"
    helper="All your Superlatives and Invites will come your way with this name, so make it unforgettable!"
  />
)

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

  // Placeholder for the real submission in Step 13 — the /welcome guard
  // requires a success status, so the stub has to set one.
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