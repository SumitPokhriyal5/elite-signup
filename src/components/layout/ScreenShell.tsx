import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/* Structural shell shared by every screen. SPEC.md §9.
   mobile — single column, footer pinned to the viewport
   md     — centered card, footer inline
   lg     — right pane of the split layout, footer inline          */

type ScreenShellProps = {
  header?: ReactNode
  children: ReactNode
  footer?: ReactNode
  /** Splash uses the gradient mesh instead of the flat black canvas. */
  variant?: 'default' | 'splash'
  className?: string
}

export function ScreenShell({
  header,
  children,
  footer,
  variant = 'default',
  className,
}: ScreenShellProps) {
  return (
    <div
      className={cn(
        'relative flex min-h-dvh flex-col overflow-x-clip',
        variant === 'splash' ? 'splash-mesh' : 'bg-bg',
        className,
      )}
    >
      {variant === 'splash' && (
        <div className="splash-veil pointer-events-none absolute inset-0" aria-hidden="true" />
      )}

      <div
        className={cn(
          'relative z-10 mx-auto flex w-full flex-1 flex-col',
          'px-gutter pt-gutter',
          'md:max-w-130 md:justify-center md:px-8 md:py-12',
          'lg:max-w-120',
        )}
      >
        <div
          className={cn(
            'flex flex-1 flex-col',
            'md:border-line-subtle md:bg-surface md:rounded-card md:flex-none md:border md:p-10',
          )}
        >
          {header}
          <main className="flex-1 md:flex-none">{children}</main>

          {footer && (
            <div
              data-screen-footer
              className={cn(
                'sticky bottom-0 z-20 flex flex-col gap-3 pt-6 pb-6',
                variant === 'splash' ? '' : 'bg-bg',
                'md:static md:bg-transparent md:pb-0',
              )}
              style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}
            >
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
