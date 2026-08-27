export const BRAND = {
  name: 'Elite',
  tagline: 'AN APP ONLY FOR',
  audience: 'EXTROVERTS',
  warning: 'Warning: Entering may lead to spontaneous dancing and unsolicited high-fives!',
} as const

/** Verbatim from the app. The EARLLY typo is intentional — the next line jokes about it. */
export const MANIFESTO: ReadonlyArray<readonly [string, string, string]> = [
  ['KINDNESS = GOOD ', 'HAIR', ' DAY'],
  ['SIP IN? ', 'CHIP', ' IN.'],
  ['GHOSTING IS FOR ', 'HALLOWEEN', '.'],
  ['OUTFITS LOUD, ', 'INTENTIONS', ' CLEAR.'],
  ['JOINING? FREE. HOSTING? ', 'ALSO', ' FREE.'],
  ['EARLLY IS ', 'ICONIC', '.'],
  ['YES. ', 'SPELLING', ' MISTAKE.'],
]

export const TERMS_BODY =
  "BY USING THIS APP, YOU'RE AGREEING TO KEEP THINGS FUN, SAFE, AND RESPECTFUL... AND ALSO AGREEING TO OUR TERMS AND CONDITIONS. POLITENESS IS A MUST—TREAT OTHERS HOW YOU'D WANT TO BE TREATED. EVERYONE HERE IS LOOKING FOR REASONS TO {PARTY}, SO BRING YOUR BEST VIBE AND EXPECT THE SAME FROM OTHERS. LET'S PARTY RESPONSIBLY AND MAKE EVERY EXPERIENCE A GREAT ONE!"

export const STORAGE_KEY = 'elite.signup.v1'

/** Timings from SPEC.md §5 — here so the DevPanel can scale them. */
export const TIMING = {
  splashMs: 1800,
  otpResendCooldownMs: 30_000,
  otpExpiryMs: 5 * 60_000,
  otpMaxAttempts: 3,
  otpLockoutMs: 30_000,
  usernameDebounceMs: 500,
  inviteDebounceMs: 600,
} as const

export const AGE_MIN = 18
export const AGE_MAX = 100
export const SPLASH_SEEN_KEY = 'elite.splash.seen'

/** Every new member starts with 10 Honorary Vibe Tokens. */
export const BASE_HVT = 10