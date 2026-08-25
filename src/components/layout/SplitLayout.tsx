import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

import { BrandMark } from './BrandMark'
import { MANIFESTO } from '@/lib/constants'

/* lg+ only. Fills the dead space the mobile-only app layout leaves behind on
   desktop. SPEC.md §9, improvement #10. */

export function SplitLayout({ children }: { children: ReactNode }) {
  const [line, setLine] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setLine((n) => (n + 1) % MANIFESTO.length), 4000)
    return () => window.clearInterval(id)
  }, [])

  const [before, accent, after] = MANIFESTO[line]

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[45fr_55fr]">
      <aside
        className="splash-mesh relative hidden flex-col justify-between p-12 lg:flex"
        aria-hidden="true"
      >
        <div className="splash-veil absolute inset-0" />
        <BrandMark size="lg" className="relative z-10" />
        <p key={line} className="text-manifesto relative z-10 max-w-xs uppercase">
          {before}
          <span className="text-accent">{accent}</span>
          {after}
        </p>
      </aside>

      <div className="min-w-0">{children}</div>
    </div>
  )
}