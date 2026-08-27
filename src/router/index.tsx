import { createBrowserRouter } from 'react-router-dom'

import { Root } from './layouts'
import { WizardLayout } from '@/features/signup/WizardLayout'
import { RequireSuccess } from './guards'
import { ROUTES } from '@/lib/routes'
import { UiGallery } from '@/dev/UiGallery'
import { ValidationHarness } from '@/dev/ValidationHarness'

import { Splash } from '@/pages/Splash'
import { Terms } from '@/pages/Terms'
import { Blocked } from '@/pages/Blocked'
import { Welcome } from '@/pages/Welcome'
import { NotFound } from '@/pages/NotFound'


import { TokenPreview } from '@/dev/TokenPreview'
import { EmailStep } from '@/features/signup/steps/EmailStep'
import { OtpStep } from '@/features/signup/steps/OtpStep'
import { NameStep } from '@/features/signup/steps/NameStep'
import { UsernameStep } from '@/features/signup/steps/UsernameStep'
import { AgeStep } from '@/features/signup/steps/AgeStep'
import { PronounsStep } from '@/features/signup/steps/PronounsStep'
import { InviteStep } from '@/features/signup/steps/InviteStep'

export const router = createBrowserRouter([
  {
    element: <Root />,
    children: [
      { path: ROUTES.splash, element: <Splash /> },
      {
        element: <WizardLayout />,
        children: [
          { path: ROUTES.terms, element: <Terms /> },
          { path: ROUTES.email, element: <EmailStep /> },
          { path: ROUTES.otp, element: <OtpStep /> },
          { path: ROUTES.name, element: <NameStep /> },
          { path: ROUTES.username, element: <UsernameStep /> },
          { path: ROUTES.age, element: <AgeStep /> },
          { path: ROUTES.pronouns, element: <PronounsStep /> },
          { path: ROUTES.invite, element: <InviteStep /> },
          { path: ROUTES.blocked, element: <Blocked /> },
        ],
      },
      {
        path: ROUTES.welcome,
        element: (
          <RequireSuccess>
            <Welcome />
          </RequireSuccess>
        ),
      },
      ...(import.meta.env.DEV ? [{ path: '/dev/tokens', element: <TokenPreview /> }, { path: '/dev/ui', element: <UiGallery /> }, { path: '/dev/validation', element: <ValidationHarness /> },
] : []),
      { path: '*', element: <NotFound /> },
    ],
  },
])