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

export interface MockApi {
  requestOtp(email: string): Promise<{ sentTo: string }>
  verifyOtp(code: string): Promise<{ token: string }>
  checkUsername(username: string): Promise<{ available: boolean }>
  validateInvite(code: string): Promise<{ valid: boolean; bonus: number }>
  createAccount(profile: Profile): Promise<{ userId: string }>
}