import { TOTAL_STEPS } from '@/lib/routes'

type ProgressBarProps = {
  current: number
  total?: number
  label?: string
}

/** Improvement #2 — the app gives no sense of how long the wizard is. */
export function ProgressBar({ current, total = TOTAL_STEPS, label }: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (current / total) * 100))

  return (
    <div className="mt-6">
      <div className="flex items-baseline justify-between">
        <span className="text-label text-fg-muted uppercase">{label}</span>
        <span className="text-label text-fg-muted uppercase">
          Step {current} of {total}
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-label={`Step ${current} of ${total}`}
        className="bg-line-subtle mt-2 h-0.5 w-full overflow-hidden rounded-full"
      >
        <div
          className="ease-wizard h-full bg-white transition-[width] duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}