/** Wizard state shape. SPEC.md §6.1. */
export type SubmissionStatus = 'idle' | 'submitting' | 'error' | 'success'

export type SignupState = {
  termsAccepted: boolean
  email: string
  newsletter: boolean
  emailVerified: boolean
  name: string
  username: string
  age: number | null
  pronouns: string[]
  inviteCode: string
  inviteBonus: number
  /** Highest flow index legitimately reached — powers the route guards. */
  furthestIndex: number
  submissionStatus: SubmissionStatus
}

export const INITIAL_STATE: SignupState = {
  termsAccepted: false,
  email: '',
  newsletter: false,
  emailVerified: false,
  name: '',
  username: '',
  age: null,
  pronouns: [],
  inviteCode: '',
  inviteBonus: 0,
  furthestIndex: 0,
  submissionStatus: 'idle',
}