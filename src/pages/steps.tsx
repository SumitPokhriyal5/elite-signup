import { Stub } from './_Stub'
import { ROUTES } from '@/lib/routes'

export const EmailStep = () => (
  <Stub
    step="Pre-wizard"
    heading="Enter your email"
    label="Email"
    helper="We'll send a 6-digit code to confirm it's you."
    primary="Proceed"
    next={ROUTES.otp}
    back={ROUTES.terms}
  />
)

export const OtpStep = () => (
  <Stub
    step="Pre-wizard"
    heading="Enter OTP"
    label="Code"
    helper="A 6-digit code was sent to your email."
    primary="Verify"
    secondary="Go back"
    next={ROUTES.name}
    back={ROUTES.email}
  />
)

export const NameStep = () => (
  <Stub
    step="Step 1 of 4"
    heading={'"Name, please, for the party check!"'}
    label="Name"
    helper="This is the name shown on members and requests. Cannot be changed later."
    next={ROUTES.username}
    back={ROUTES.otp}
  />
)

export const UsernameStep = () => (
  <Stub
    step="Step 2 of 4"
    heading="Create a username that fits your vibe!"
    label="Username"
    helper="All your Superlatives and Invites will come your way with this name, so make it unforgettable!"
    next={ROUTES.age}
    back={ROUTES.name}
  />
)

export const AgeStep = () => (
  <Stub
    step="Step 3 of 4"
    heading="How many years have you been partying?"
    label="Age"
    helper="We need your age to verify you're eligible and help others know who they're connecting with."
    next={ROUTES.pronouns}
    back={ROUTES.username}
  />
)

export const PronounsStep = () => (
  <Stub
    step="Step 4 of 4"
    heading="Which pronouns feel right for you?"
    label="Pronouns"
    helper="Select the pronouns that feel right for you."
    next={ROUTES.invite}
    back={ROUTES.age}
  />
)

export const InviteStep = () => (
  <Stub
    step="Almost there"
    heading="One last thing"
    label="Enter invite code (optional)"
    helper="Enter invite code and get up to +30 HVTs!"
    primary="Sign up"
    next={ROUTES.welcome}
    back={ROUTES.pronouns}
  />
)