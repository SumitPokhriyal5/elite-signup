import { useState } from 'react'

import { Banner } from '@/components/ui/Banner'
import { Button } from '@/components/ui/Button'
import { Checkbox } from '@/components/ui/Checkbox'
import { ChipSelect } from '@/components/ui/ChipSelect'
import { Modal } from '@/components/ui/Modal'
import { OtpInput } from '@/components/ui/OtpInput'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { Spinner } from '@/components/ui/Spinner'
import { TextField } from '@/components/ui/TextField'
import { useToast } from '@/components/ui/Toast'

const PRONOUNS = [
  { value: 'She/Her', label: 'She/Her' },
  { value: 'He/Him', label: 'He/Him' },
  { value: 'They/Them', label: 'They/Them' },
  { value: 'Prefer not to say', label: 'Prefer not to say' },
]

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-line-subtle border-t pt-6">
      <h2 className="text-label text-fg-muted mb-4 uppercase">{title}</h2>
      <div className="max-w-md space-y-4">{children}</div>
    </section>
  )
}

export function UiGallery() {
  const { toast } = useToast()
  const [otp, setOtp] = useState('')
  const [shake, setShake] = useState(false)
  const [pronouns, setPronouns] = useState<string[]>([])
  const [modal, setModal] = useState(false)
  const [step, setStep] = useState(2)

  return (
    <div className="bg-bg min-h-dvh space-y-10 p-8">
      <h1 className="text-heading">UI primitives</h1>

      <Section title="Button">
        <Button>Primary</Button>
        <Button loading>Primary loading</Button>
        <Button disabled>Primary disabled</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="secondary" disabled>
          Secondary disabled
        </Button>
        <Button variant="ghost" fullWidth={false}>
          Ghost link
        </Button>
        <Spinner />
      </Section>

      <Section title="TextField">
        <TextField label="Email" placeholder="EMAIL" helper="We'll send a code here." />
        <TextField label="Email" defaultValue="nope" error="That doesn't look like a valid email address." />
        <TextField label="Username" prefix="@" hint={{ tone: 'success', message: '@aaryan is available!' }} />
        <TextField label="Username" prefix="@" suffix={<Spinner className="h-4 w-4" />} helper="Checking availability…" />
        <TextField label="Name" defaultValue={'x'.repeat(44)} counter={{ value: 44, max: 50 }} />
        <TextField label="Disabled" disabled placeholder="LOCKED" />
      </Section>

      <Section title="OtpInput">
        <OtpInput value={otp} onChange={setOtp} onComplete={(v) => toast(`Complete: ${v}`, 'success')} />
        <OtpInput value="1234" onChange={() => {}} error shake={shake} />
        <Button
          variant="secondary"
          onClick={() => {
            setShake(false)
            requestAnimationFrame(() => setShake(true))
          }}
        >
          Trigger shake
        </Button>
      </Section>

      <Section title="ChipSelect">
        <ChipSelect
          options={PRONOUNS}
          value={pronouns}
          onChange={setPronouns}
          max={2}
          exclusive={['Prefer not to say']}
          allowCustom
          onLimit={() => toast('You can pick up to 2.')}
          label="Pronouns"
        />
        <p className="text-helper text-fg-muted">Selected: {pronouns.join(', ') || 'none'}</p>
      </Section>

      <Section title="Checkbox">
        <Checkbox label="I'd like to subscribe to your newsletter" />
        <Checkbox label="I've read and agree to the Terms and Conditions" error="Required to continue." />
      </Section>

      <Section title="Banner">
        <Banner>This email is already registered. Log in instead.</Banner>
        <Banner variant="warning">Too many attempts. Try again in 0:30.</Banner>
        <Banner action={{ label: 'Retry', onClick: () => toast('Retrying…', 'info') }}>
          We couldn&rsquo;t create your account.
        </Banner>
      </Section>

      <Section title="Toast">
        <Button variant="secondary" onClick={() => toast('No connection. Check your network.')}>
          Error toast
        </Button>
        <Button variant="secondary" onClick={() => toast('Code verified.', 'success')}>
          Success toast
        </Button>
        <Button variant="secondary" onClick={() => toast('Heads up.', 'info')}>
          Info toast
        </Button>
      </Section>

      <Section title="ProgressBar">
        <ProgressBar current={step} label="Your username" />
        <Button variant="secondary" onClick={() => setStep((s) => (s % 4) + 1)}>
          Advance
        </Button>
      </Section>

      <Section title="Modal">
        <Button variant="secondary" onClick={() => setModal(true)}>
          Open modal
        </Button>
        <Modal
          open={modal}
          onClose={() => setModal(false)}
          title="Confirm your name"
          confirmLabel="Confirm"
          cancelLabel="Edit"
          onConfirm={() => setModal(false)}
        >
          Use &ldquo;Aaryan&rdquo; as your display name? This can&rsquo;t be changed later.
        </Modal>
      </Section>
    </div>
  )
}