import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { ScreenShell } from '@/components/layout/ScreenShell'
import { BrandMark } from '@/components/layout/BrandMark'
import { BRAND, TIMING } from '@/lib/constants'
import { ROUTES } from '@/lib/routes'

export function Splash() {
  const navigate = useNavigate()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), TIMING.splashMs)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <ScreenShell variant="splash">
      <div className="flex min-h-[70dvh] flex-col items-center justify-center text-center">
        <BrandMark size="lg" />
        <p className="text-eyebrow mt-16 uppercase">{BRAND.tagline}</p>
        <h1 className="text-splash mt-1 uppercase">{BRAND.audience}</h1>
        <p className="text-helper text-danger mt-4 max-w-sm">{BRAND.warning}</p>

        <button
          type="button"
          disabled={!ready}
          onClick={() => navigate(ROUTES.terms)}
          className="text-btn rounded-field h-btn disabled:text-fg-disabled relative mt-8 w-full max-w-sm overflow-hidden bg-white uppercase text-black transition"
        >
          {/* improvement #11 — determinate wash instead of a dead LOADING label */}
          {!ready && (
            <span
              className="bg-accent/30 absolute inset-y-0 left-0 animate-[grow_1800ms_linear_forwards]"
              style={{ width: 0 }}
              aria-hidden="true"
            />
          )}
          <span className="relative">{ready ? "Let's go" : 'Loading'}</span>
        </button>
      </div>

      <style>{`@keyframes grow { to { width: 100% } }`}</style>
    </ScreenShell>
  )
}