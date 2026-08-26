import { Outlet, useBlocker, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'

import { SplitLayout } from '@/components/layout/SplitLayout'
import { Modal } from '@/components/ui/Modal'
import { RequireFlow } from '@/router/guards'
import { useBeforeUnload } from '@/hooks/useBeforeUnload'
import { FLOW_ORDER, ROUTES } from '@/lib/routes'
import { useWizard } from './WizardContext'

/** Leaving to these is intentional, not an abandonment. */
const ALLOWED_EXITS: string[] = [ROUTES.welcome, ROUTES.blocked]

const VARIANTS = {
  enter: (direction: number) => ({ opacity: 0, x: direction > 0 ? 24 : -24 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction > 0 ? -24 : 24 }),
}

const FLAT = {
  enter: { opacity: 0 },
  center: { opacity: 1 },
  exit: { opacity: 0 },
}

export function WizardLayout() {
  const location = useLocation()
  const reduced = useReducedMotion()
  const { state } = useWizard()

  const flowIndex = FLOW_ORDER.indexOf(location.pathname)

   // Derive direction by comparing against the previous location. Adjusting
  // state during render is the sanctioned pattern here — React re-runs this
  // component immediately with the new values, before anything paints, so
  // AnimatePresence gets the right direction on the very first render of the
  // new route. Browser back/forward included.
  const [prevIndex, setPrevIndex] = useState(flowIndex)
  const [direction, setDirection] = useState(1)

  if (prevIndex !== flowIndex) {
    setDirection(flowIndex >= prevIndex ? 1 : -1)
    setPrevIndex(flowIndex)
  }

  // Guard only once real profile data exists — nobody minds losing an email field.
  const hasProgress =
    state.furthestIndex >= FLOW_ORDER.indexOf(ROUTES.name) && state.submissionStatus !== 'success'

  useBeforeUnload(hasProgress)

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      hasProgress &&
      FLOW_ORDER.includes(currentLocation.pathname) &&
      !FLOW_ORDER.includes(nextLocation.pathname) &&
      !ALLOWED_EXITS.includes(nextLocation.pathname),
  )

  return (
    <SplitLayout>
      <RequireFlow>
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={location.pathname}
            custom={direction}
            variants={reduced ? FLAT : VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: reduced ? 0.15 : 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </RequireFlow>

      <Modal
        open={blocker.state === 'blocked'}
        onClose={() => blocker.reset?.()}
        title="Leave signup?"
        confirmLabel="Leave"
        cancelLabel="Keep going"
        onConfirm={() => blocker.proceed?.()}
      >
        You haven&rsquo;t finished setting up your profile. Your answers are saved for this session,
        but you&rsquo;ll have to come back to finish.
      </Modal>
    </SplitLayout>
  )
}