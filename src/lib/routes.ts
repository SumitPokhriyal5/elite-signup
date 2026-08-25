/** Single source of truth for paths. SPEC.md §2. */
export const ROUTES = {
  splash: '/',
  terms: '/terms',
  email: '/signup/email',
  otp: '/signup/otp',
  name: '/signup/name',
  username: '/signup/username',
  age: '/signup/age',
  pronouns: '/signup/pronouns',
  invite: '/signup/invite',
  blocked: '/signup/blocked',
  welcome: '/welcome',
} as const

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES]

/**
 * The four screens that make up the "GETTING READY" wizard.
 * Index + 1 is what the progress bar reports. SPEC.md §6.4.
 */
export const WIZARD_STEPS = [
  { path: ROUTES.name, key: 'name', label: 'Your name' },
  { path: ROUTES.username, key: 'username', label: 'Your username' },
  { path: ROUTES.age, key: 'age', label: 'Your age' },
  { path: ROUTES.pronouns, key: 'pronouns', label: 'Your pronouns' },
] as const

export const TOTAL_STEPS = WIZARD_STEPS.length

/** Ordered gate sequence used by the route guards. SPEC.md §6.2. */
export const FLOW_ORDER: string[] = [
  ROUTES.terms,
  ROUTES.email,
  ROUTES.otp,
  ROUTES.name,
  ROUTES.username,
  ROUTES.age,
  ROUTES.pronouns,
  ROUTES.invite,
]

export function stepIndexFor(pathname: string) {
  return WIZARD_STEPS.findIndex((s) => s.path === pathname)
}