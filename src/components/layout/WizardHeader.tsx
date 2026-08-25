import { BrandMark } from './BrandMark'

/** E• left, GETTING READY right. Omit the eyebrow on pre-wizard screens. */
export function WizardHeader({ eyebrow }: { eyebrow?: string }) {
  return (
    <header className="flex items-start justify-between">
      <BrandMark size="sm" />
      {eyebrow && <span className="text-brandbar uppercase">{eyebrow}</span>}
    </header>
  )
}