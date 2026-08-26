/* Mock service layer. SPEC §8.
   Deterministic fixtures + artificial latency, no network.
   Step 12 adds the DevPanel UI on top of `devControls`. */

export type ApiErrorCode =
  | 'NETWORK'
  | 'SERVER'
  | 'CONFLICT'
  | 'RATE_LIMIT'
  | 'INVALID'
  | 'EXPIRED'
  | 'LOCKED'

export class ApiError extends Error {
  constructor(
    public code: ApiErrorCode,
    message: string,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

export type Profile = {
  email: string
  newsletter: boolean
  name: string
  username: string
  age: number
  pronouns: string[]
  inviteCode: string
}

export type ForcedFailure = 'network' | 'server' | 'rate_limit' | 'conflict' | null

/* ------------------------------------------------------------ fixtures */

export const VALID_OTP = '123456'

const REGISTERED_EMAILS = new Set(['taken@elite.test'])
const BROKEN_EMAILS = new Set(['error@elite.test'])
const TAKEN_USERNAMES = new Set(['himanshusoni', 'vaibhav', 'elite', 'admin', 'party', 'test'])

const INVITE_CODES: Record<string, number> = {
  PARTY30: 30,
  VIBE20: 20,
  ELITE10: 10,
}
const EXPIRED_INVITE_CODES = new Set(['EXPIRED1'])

/* ------------------------------------------------------- dev overrides */

let forcedFailure: ForcedFailure = null
let latencyMultiplier = 1
let otpRequestCount = 0

export const devControls = {
  setForcedFailure(value: ForcedFailure) {
    forcedFailure = value
  },
  getForcedFailure: () => forcedFailure,
  setSlowMode(on: boolean) {
    latencyMultiplier = on ? 5 : 1
  },
  isSlowMode: () => latencyMultiplier !== 1,
  reset() {
    forcedFailure = null
    latencyMultiplier = 1
    otpRequestCount = 0
  },
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms * latencyMultiplier))

/** Applied after the delay so the caller's spinner is always visible first. */
function applyForcedFailure(allow: Exclude<ForcedFailure, null>[]) {
  if (!forcedFailure || !allow.includes(forcedFailure)) return

  switch (forcedFailure) {
    case 'network':
      throw new ApiError('NETWORK', 'No connection. Check your network and retry.')
    case 'server':
      throw new ApiError('SERVER', 'Something went wrong. Please try again.')
    case 'rate_limit':
      throw new ApiError('RATE_LIMIT', 'Too many requests. Try again in 60 seconds.')
    case 'conflict':
      throw new ApiError('CONFLICT', 'That username was just taken.')
  }
}

/* ------------------------------------------------------------------ api */

export const mockApi = {
  async requestOtp(email: string): Promise<{ sentTo: string }> {
    await delay(1200)
    applyForcedFailure(['network', 'server', 'rate_limit'])

    otpRequestCount += 1
    // 1 initial send + 3 resends is the legitimate ceiling; anything beyond is abuse
    if (otpRequestCount > 4) {
      throw new ApiError('RATE_LIMIT', 'Too many requests. Try again in 60 seconds.')
    }

    const normalized = email.trim().toLowerCase()
    if (BROKEN_EMAILS.has(normalized)) {
      throw new ApiError('SERVER', 'Something went wrong. Please try again.')
    }
    if (REGISTERED_EMAILS.has(normalized)) {
      throw new ApiError('CONFLICT', 'This email is already registered. Log in instead.')
    }

    return { sentTo: normalized }
  },

  async verifyOtp(code: string): Promise<{ token: string }> {
    await delay(1000)
    applyForcedFailure(['network', 'server'])

    if (code !== VALID_OTP) throw new ApiError('INVALID', 'Incorrect code.')
    return { token: 'mock-session-token' }
  },

  async checkUsername(username: string): Promise<{ available: boolean }> {
    await delay(600)
    applyForcedFailure(['network', 'server'])

    return { available: !TAKEN_USERNAMES.has(username.trim().toLowerCase()) }
  },

  async validateInvite(code: string): Promise<{ valid: boolean; bonus: number }> {
    await delay(600)
    applyForcedFailure(['network', 'server'])

    const normalized = code.trim().toUpperCase()
    if (EXPIRED_INVITE_CODES.has(normalized)) {
      throw new ApiError('EXPIRED', 'This code has expired.')
    }

    const bonus = INVITE_CODES[normalized]
    return bonus ? { valid: true, bonus } : { valid: false, bonus: 0 }
  },

  async createAccount(profile: Profile): Promise<{ userId: string }> {
    await delay(2000)
    applyForcedFailure(['network', 'server', 'conflict'])

    if (TAKEN_USERNAMES.has(profile.username.toLowerCase())) {
      throw new ApiError('CONFLICT', 'That username was just taken.')
    }
    return { userId: `usr_${Math.random().toString(36).slice(2, 10)}` }
  },
}