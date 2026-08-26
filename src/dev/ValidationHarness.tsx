import type { ZodTypeAny } from 'zod'

import {
  ageSchema,
  customPronounSchema,
  emailSchema,
  inviteSchema,
  nameSchema,
  otpSchema,
  pronounsSchema,
  usernameSchema,
} from '@/features/signup/schemas'
import { cn } from '@/lib/cn'

type Case = { label: string; input: unknown; expect: string | null }
type Group = { name: string; schema: ZodTypeAny; cases: Case[] }

const wrap = (key: string, value: unknown, extra: Record<string, unknown> = {}) => ({
  [key]: value,
  ...extra,
})

const GROUPS: Group[] = [
  {
    name: 'Email',
    schema: emailSchema,
    cases: [
      { label: 'valid', input: wrap('email', 'a@b.co', { newsletter: false }), expect: null },
      { label: 'empty', input: wrap('email', '', { newsletter: false }), expect: 'Email is required.' },
      { label: 'whitespace only', input: wrap('email', '   ', { newsletter: false }), expect: 'Email is required.' },
      { label: 'no @', input: wrap('email', 'nope', { newsletter: false }), expect: "That doesn't look like a valid email address." },
      { label: 'no TLD', input: wrap('email', 'a@b', { newsletter: false }), expect: "That doesn't look like a valid email address." },
      { label: 'too long', input: wrap('email', `${'a'.repeat(250)}@b.co`, { newsletter: false }), expect: 'Email is too long.' },
      { label: 'local part > 64', input: wrap('email', `${'a'.repeat(65)}@b.co`, { newsletter: false }), expect: "That doesn't look like a valid email address." },
      { label: 'trims padding', input: wrap('email', '  a@b.co  ', { newsletter: false }), expect: null },
    ],
  },
  {
    name: 'OTP',
    schema: otpSchema,
    cases: [
      { label: 'valid', input: wrap('code', '123456'), expect: null },
      { label: 'short', input: wrap('code', '123'), expect: 'Enter all 6 digits.' },
      { label: 'letters', input: wrap('code', 'abc123'), expect: 'Codes are numbers only.' },
    ],
  },
  {
    name: 'Name',
    schema: nameSchema,
    cases: [
      { label: 'valid', input: wrap('name', 'Aaryan Tripathi'), expect: null },
      { label: 'accented', input: wrap('name', 'Zoë Müller'), expect: null },
      { label: "O'Brien-Smith", input: wrap('name', "O'Brien-Smith"), expect: null },
      { label: 'empty', input: wrap('name', ''), expect: 'Please enter your name.' },
      { label: 'whitespace only', input: wrap('name', '    '), expect: 'Please enter your name.' },
      { label: 'one char', input: wrap('name', 'A'), expect: 'Name must be at least 2 characters.' },
      { label: '51 chars', input: wrap('name', 'a'.repeat(51)), expect: "Name can't exceed 50 characters." },
      { label: 'has digit', input: wrap('name', 'Aaryan2'), expect: "Name can't contain numbers." },
      { label: 'has symbol', input: wrap('name', 'Aaryan!'), expect: 'Name can only contain letters, spaces, hyphens and apostrophes.' },
      { label: 'all same char', input: wrap('name', 'aaaa'), expect: 'Please enter a real name.' },
      { label: 'collapses spaces', input: wrap('name', 'Aaryan    Tripathi'), expect: null },
    ],
  },
  {
    name: 'Username',
    schema: usernameSchema,
    cases: [
      { label: 'valid', input: wrap('username', 'aaryan.t_1'), expect: null },
      { label: 'uppercases down', input: wrap('username', 'AARYAN'), expect: null },
      { label: 'empty', input: wrap('username', ''), expect: 'Please choose a username.' },
      { label: 'two chars', input: wrap('username', 'ab'), expect: 'Username must be at least 3 characters.' },
      { label: '21 chars', input: wrap('username', 'a'.repeat(21)), expect: "Username can't exceed 20 characters." },
      { label: 'starts with digit', input: wrap('username', '1abc'), expect: 'Username must start with a letter.' },
      { label: 'has hyphen', input: wrap('username', 'aar-yan'), expect: 'Only letters, numbers, dots and underscores allowed.' },
      { label: 'double dot', input: wrap('username', 'aar..yan'), expect: 'No consecutive dots or underscores.' },
      { label: 'dot underscore', input: wrap('username', 'aar._yan'), expect: 'No consecutive dots or underscores.' },
      { label: 'trailing dot', input: wrap('username', 'aaryan.'), expect: "Username can't end with a dot or underscore." },
      { label: 'reserved', input: wrap('username', 'admin'), expect: "That username isn't available." },
    ],
  },
  {
    name: 'Age',
    schema: ageSchema,
    cases: [
      { label: '24', input: wrap('age', '24'), expect: null },
      { label: '15 (goes to block screen)', input: wrap('age', '15'), expect: null },
      { label: 'empty', input: wrap('age', ''), expect: 'Please enter your age.' },
      { label: 'whitespace only', input: wrap('age', '  '), expect: 'Please enter your age.' },
      { label: 'zero', input: wrap('age', '0'), expect: 'Please enter a valid age.' },
      { label: 'eight', input: wrap('age', '8'), expect: 'Please enter a valid age.' },
      { label: '101', input: wrap('age', '101'), expect: 'Please enter a valid age.' },
      { label: '1000', input: wrap('age', '1000'), expect: 'Please enter a valid age.' },
      { label: 'leading zeros', input: wrap('age', '024'), expect: null },
    ],
  },
  {
    name: 'Pronouns',
    schema: pronounsSchema,
    cases: [
      { label: 'one', input: wrap('pronouns', ['They/Them']), expect: null },
      { label: 'two', input: wrap('pronouns', ['She/Her', 'They/Them']), expect: null },
      { label: 'none', input: wrap('pronouns', []), expect: 'Please pick at least one option.' },
      { label: 'three', input: wrap('pronouns', ['a', 'b', 'c']), expect: 'You can pick up to 2.' },
    ],
  },
  {
    name: 'Custom pronoun',
    schema: customPronounSchema,
    cases: [
      { label: 'They/Them', input: 'They/Them', expect: null },
      { label: 'empty', input: '', expect: 'Enter your pronouns or pick from the list.' },
      { label: 'one char', input: 'a', expect: 'Pronouns must be 2–20 characters.' },
      { label: '21 chars', input: 'a'.repeat(21), expect: 'Pronouns must be 2–20 characters.' },
      { label: 'has digit', input: 'They2', expect: 'Use a format like They/Them.' },
    ],
  },
  {
    name: 'Invite code',
    schema: inviteSchema,
    cases: [
      { label: 'empty is valid', input: wrap('inviteCode', ''), expect: null },
      { label: 'PARTY30', input: wrap('inviteCode', 'PARTY30'), expect: null },
      { label: 'lowercase ok', input: wrap('inviteCode', 'party30'), expect: null },
      { label: 'strips hyphen', input: wrap('inviteCode', 'PAR-TY30'), expect: null },
      { label: 'too short', input: wrap('inviteCode', 'AB1'), expect: 'Invite codes are at least 4 characters.' },
      { label: 'too long', input: wrap('inviteCode', 'A'.repeat(11)), expect: 'Invite codes are at most 10 characters.' },
    ],
  },
]

function firstMessage(schema: ZodTypeAny, input: unknown) {
  const result = schema.safeParse(input)
  return result.success ? null : (result.error.issues[0]?.message ?? 'unknown error')
}

export function ValidationHarness() {
  const results = GROUPS.map((group) => ({
    ...group,
    rows: group.cases.map((c) => {
      const actual = firstMessage(group.schema, c.input)
      return { ...c, actual, pass: actual === c.expect }
    }),
  }))

  const total = results.reduce((n, g) => n + g.rows.length, 0)
  const failed = results.reduce((n, g) => n + g.rows.filter((r) => !r.pass).length, 0)

  return (
    <div className="bg-bg min-h-dvh space-y-8 p-8">
      <header>
        <h1 className="text-heading">Validation harness</h1>
        <p className={cn('text-helper mt-2', failed ? 'text-danger' : 'text-success')}>
          {total - failed}/{total} passing
        </p>
      </header>

      {results.map((group) => (
        <section key={group.name}>
          <h2 className="text-label text-fg-muted mb-3 uppercase">{group.name}</h2>
          <div className="border-line-subtle rounded-card divide-line-subtle divide-y border">
            {group.rows.map((row) => (
              <div key={row.label} className="grid grid-cols-[1.5rem_1fr_2fr] gap-3 px-4 py-2.5">
                <span className={row.pass ? 'text-success' : 'text-danger'}>
                  {row.pass ? '✓' : '✕'}
                </span>
                <span className="text-helper text-fg">{row.label}</span>
                <span className="text-error text-fg-muted">
                  {row.actual ?? <span className="text-success">valid</span>}
                  {!row.pass && (
                    <span className="text-danger block">expected: {row.expect ?? 'valid'}</span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}