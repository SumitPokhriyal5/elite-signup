import { z } from 'zod'

import { AGE_MAX, AGE_MIN } from '@/lib/constants'

/* ------------------------------------------------------------------
   Shared react-hook-form config. SPEC §5: validate on blur first, then
   live-update on change once the field has been touched. Never nag
   someone mid-keystroke on a field they haven't left yet.
------------------------------------------------------------------- */
export const stepFormOptions = {
  mode: 'onTouched',
  reValidateMode: 'onChange',
  shouldFocusError: true,
} as const

/* ---------------------------------------------------------------- Email */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i

export const emailSchema = z.object({
  email: z
    .string()
    .transform((v) => v.trim())
    .pipe(
      z
        .string()
        .min(1, 'Email is required.')
        .max(254, 'Email is too long.')
        .regex(EMAIL_RE, "That doesn't look like a valid email address.")
        // RFC caps the local part at 64 octets; most providers reject sooner
        .refine(
          (v) => (v.split('@')[0] ?? '').length <= 64,
          "That doesn't look like a valid email address.",
        ),
    ),
  newsletter: z.boolean(),
})

export type EmailValues = z.input<typeof emailSchema>

/* ------------------------------------------------------------------ OTP */

export const otpSchema = z.object({
  code: z
    .string()
    .regex(/^\d*$/, 'Codes are numbers only.')
    .length(6, 'Enter all 6 digits.'),
})

export type OtpValues = z.input<typeof otpSchema>

/* ----------------------------------------------------------------- Name */

// Letters from any script, plus combining marks, space, apostrophe, period, hyphen
const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M} '.-]*$/u

export const nameSchema = z.object({
  name: z
    .string()
    .transform((v) => v.trim().replace(/\s+/g, ' '))
    .pipe(
      z
        .string()
        .min(1, 'Please enter your name.')
        .min(2, 'Name must be at least 2 characters.')
        .max(50, "Name can't exceed 50 characters.")
        // Digits get their own message — a generic "invalid characters" here
        // reads as a bug to anyone who typed their name with a number in it
        .refine((v) => !/\d/.test(v), "Name can't contain numbers.")
        .refine(
          (v) => NAME_RE.test(v),
          'Name can only contain letters, spaces, hyphens and apostrophes.',
        )
        .refine(
          (v) => new Set(v.replace(/\s/g, '').toLowerCase()).size > 1,
          'Please enter a real name.',
        ),
    ),
})

export type NameValues = z.input<typeof nameSchema>

/* ------------------------------------------------------------- Username */

export const RESERVED_USERNAMES = [
  'admin',
  'root',
  'elite',
  'support',
  'help',
  'official',
  'moderator',
  'mod',
  'api',
  'null',
  'undefined',
  'party',
  'host',
]

export const usernameSchema = z.object({
  username: z
    .string()
    .transform((v) => v.trim().toLowerCase())
    .pipe(
      z
        .string()
        .min(1, 'Please choose a username.')
        .min(3, 'Username must be at least 3 characters.')
        .max(20, "Username can't exceed 20 characters.")
        .refine((v) => /^[a-z]/.test(v), 'Username must start with a letter.')
        .refine(
          (v) => /^[a-z0-9._]+$/.test(v),
          'Only letters, numbers, dots and underscores allowed.',
        )
        // Catches .. __ ._ and _.
        .refine((v) => !/[._]{2}/.test(v), 'No consecutive dots or underscores.')
        .refine((v) => !/[._]$/.test(v), "Username can't end with a dot or underscore.")
        .refine((v) => !RESERVED_USERNAMES.includes(v), "That username isn't available."),
    ),
})

export type UsernameValues = z.input<typeof usernameSchema>

/** Suggestions offered when the async availability check comes back taken. */
export function suggestUsernames(base: string) {
  const trimmed = base.slice(0, 18)
  return [`${trimmed}_`, `${trimmed}1`]
}

/* ------------------------------------------------------------------ Age */

/**
 * Kept as a string so the form value and the schema output share a type.
 *
 * The 18+ gate is deliberately NOT an error here — SPEC §5.5 routes 13-17 to a
 * dedicated block screen. Under 13 stays an inline error: at that point a typo
 * is far more likely than a real user.
 */
export const ageSchema = z.object({
  age: z
    .string()
    .transform((v) => v.trim().replace(/^0+(?=\d)/, ''))
    .pipe(
      z
        .string()
        .min(1, 'Please enter your age.')
        .regex(/^\d{1,3}$/, 'Please enter a valid age.')
        .refine((v) => {
          const n = Number(v)
          return n >= 13 && n <= AGE_MAX
        }, 'Please enter a valid age.'),
    ),
})

export type AgeValues = z.input<typeof ageSchema>

export const isUnderage = (age: number) => age < AGE_MIN

/* ------------------------------------------------------------- Pronouns */

export const PRONOUN_OPTIONS = [
  { value: 'She/Her', label: 'She/Her' },
  { value: 'He/Him', label: 'He/Him' },
  { value: 'They/Them', label: 'They/Them' },
  { value: 'Ze/Zir', label: 'Ze/Zir' },
  { value: 'Xe/Xem', label: 'Xe/Xem' },
  { value: 'Prefer not to say', label: 'Prefer not to say' },
]

export const EXCLUSIVE_PRONOUNS = ['Prefer not to say']
export const MAX_PRONOUNS = 2

export const pronounsSchema = z.object({
  pronouns: z
    .array(z.string())
    .min(1, 'Please pick at least one option.')
    .max(MAX_PRONOUNS, `You can pick up to ${MAX_PRONOUNS}.`),
})

export type PronounsValues = z.input<typeof pronounsSchema>

/** Validated separately — the custom chip has its own inline input. */
export const customPronounSchema = z
  .string()
  .transform((v) => v.trim())
  .pipe(
    z
      .string()
      .min(1, 'Enter your pronouns or pick from the list.')
      .min(2, 'Pronouns must be 2–20 characters.')
      .max(20, 'Pronouns must be 2–20 characters.')
      .regex(/^[A-Za-z]+(\/[A-Za-z]+){0,2}$/, 'Use a format like They/Them.'),
  )

/* ---------------------------------------------------------- Invite code */

export const inviteSchema = z.object({
  inviteCode: z
    .string()
    .transform((v) => v.trim().toUpperCase().replace(/[\s-]/g, ''))
    .superRefine((v, ctx) => {
      // Optional field: empty is a valid submission, so bail before any check
      if (v === '') return

      if (v.length < 4) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Invite codes are at least 4 characters.' })
        return
      }
      if (v.length > 10) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Invite codes are at most 10 characters.' })
        return
      }
      if (!/^[A-Z0-9]+$/.test(v)) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Codes use letters and numbers only.' })
      }
    }),
})

export type InviteValues = z.input<typeof inviteSchema>