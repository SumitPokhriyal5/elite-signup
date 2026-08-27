import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'

import { BrandMark } from '@/components/layout/BrandMark'
import { GradientMesh } from '@/components/layout/GradientMesh'
import { Button } from '@/components/ui/Button'
import { BRAND, SPLASH_SEEN_KEY, TIMING } from '@/lib/constants'
import { ROUTES } from '@/lib/routes'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'


function alreadySeen() {
  try {
    return window.sessionStorage.getItem(SPLASH_SEEN_KEY) === '1'
  } catch {
    return false
  }
}

export function Splash() {
  const navigate = useNavigate()
  const reduced = useReducedMotion()

  // Returning within the same session skips the theatrical wait.
  const [ready, setReady] = useState(alreadySeen)
  // Flips on the next frame so the width transition actually animates.
  const [armed, setArmed] = useState(false)
  useDocumentTitle('Elite — An app only for extroverts')

  useEffect(() => {
    if (ready) return

    const raf = requestAnimationFrame(() => setArmed(true))
    const timer = window.setTimeout(() => {
      setReady(true)
      try {
        window.sessionStorage.setItem(SPLASH_SEEN_KEY, '1')
      } catch {
        /* private mode — the splash simply replays next time */
      }
    }, TIMING.splashMs)

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(timer)
    }
  }, [ready])

  const rise = (delay: number) =>
    reduced
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.3, delay } }
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden">
      <GradientMesh />

      {/* Logo owns the flexible middle, matching the app's vertical rhythm */}
      <div className="relative z-10 flex flex-1 items-center justify-center">
        <motion.div {...rise(0.1)}>
          <BrandMark size="lg" className="h-16" />
        </motion.div>
      </div>

      <div className="px-gutter relative z-10 pb-10 text-center">
        <motion.p {...rise(0.35)} className="text-eyebrow uppercase">
          {BRAND.tagline}
        </motion.p>

        <motion.h1 {...rise(0.45)} className="text-splash mt-1 uppercase">
          {BRAND.audience}
        </motion.h1>

        <motion.p
          {...rise(0.55)}
          className="text-helper text-danger mx-auto mt-4 max-w-sm text-balance"
        >
          {BRAND.warning}
        </motion.p>

        <motion.div {...rise(0.65)} className="mx-auto mt-8 max-w-sm">
          <Button
            onClick={() => navigate(ROUTES.terms)}
            disabled={!ready}
            className="relative overflow-hidden"
          >
            {/* improvement #11 — determinate wash instead of a dead LOADING label */}
            {!ready && (
              <span
                aria-hidden="true"
                className="bg-accent/35 absolute inset-y-0 left-0 transition-[width] ease-linear"
                style={{ width: armed ? '100%' : '0%', transitionDuration: `${TIMING.splashMs}ms` }}
              />
            )}
            <span className="relative">{ready ? "Let's go" : 'Loading'}</span>
          </Button>
        </motion.div>

        {/* Announced once, so screen readers learn the button became actionable */}
        <span aria-live="polite" className="sr-only">
          {ready ? 'Ready. Continue to terms and conditions.' : 'Loading'}
        </span>
      </div>
    </div>
  )
}