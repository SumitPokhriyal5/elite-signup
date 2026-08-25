const COLORS = [
  'bg', 'surface', 'raised', 'line', 'line-hover', 'line-subtle',
  'fg', 'fg-helper', 'fg-muted', 'fg-disabled',
  'accent', 'accent-dim', 'success', 'danger', 'warning',
]

const TYPE = [
  ['text-splash', 'Splash 34/700'],
  ['text-heading', 'Heading 28/700'],
  ['text-brandbar uppercase', 'Brandbar 16/700'],
  ['text-label uppercase text-fg-muted', 'Label 13/400'],
  ['text-field', 'Field 16/400'],
  ['text-helper text-fg-helper', 'Helper 15/400'],
  ['text-error text-danger', 'Error 13/500'],
  ['text-btn uppercase', 'Button 15/600'],
  ['text-manifesto uppercase', 'Manifesto 15/700'],
]

export function TokenPreview() {
  return (
    <div className="bg-bg min-h-dvh space-y-10 p-8">
      <section>
        <h2 className="text-heading mb-4">Color</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {COLORS.map((c) => (
            <div key={c} className="border-line-subtle rounded-field border p-3">
              {/* inline var() — a template-literal class would not be scanned by Tailwind */}
              <div
                className="border-line-subtle h-10 w-full rounded border"
                style={{ background: `var(--color-${c})` }}
              />
              <p className="text-label text-fg-muted mt-2 lowercase">{c}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-heading mb-4">Type</h2>
        <div className="space-y-3">
          {TYPE.map(([cls, label]) => (
            <p key={label} className={cls}>
              {label}
            </p>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-heading mb-4">Geometry &amp; states</h2>
        <div className="max-w-sm space-y-3">
          <input
            placeholder="DEFAULT"
            className="rounded-field border-line h-field text-field placeholder:text-fg-disabled w-full border bg-transparent px-4"
          />
          <input
            placeholder="ERROR"
            className="rounded-field border-danger h-field text-field placeholder:text-fg-disabled w-full border bg-transparent px-4"
          />
          <button className="text-btn rounded-field h-btn w-full bg-white uppercase text-black">
            Primary
          </button>
          <button
            disabled
            className="text-btn rounded-field h-btn text-fg-disabled w-full border border-[#2a2a2a] bg-white/30 uppercase"
          >
            Primary disabled
          </button>
          <button className="text-btn rounded-field h-btn border-fg w-full border uppercase">
            Secondary
          </button>
          <div className="flex gap-2">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-otp border-line h-14 border-b-2" />
            ))}
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-heading mb-4">Splash mesh</h2>
        <div className="splash-mesh rounded-card relative h-48 overflow-hidden">
          <div className="splash-veil absolute inset-0" />
        </div>
      </section>
    </div>
  )
}