/**
 * Keystroke-level filters. Applied in onChange, before the value reaches
 * react-hook-form.
 *
 * Deliberately NOT masking the name field: SPEC §5.3 requires "Name can't
 * contain numbers." to be shown, which can only happen if the digit is
 * allowed to land in the input first.
 */

/** Age, OTP — strips anything non-numeric. */
export const digitsOnly = (value: string) => value.replace(/\D/g, '')

/** Username — forces lowercase and drops every disallowed character. */
export const usernameMask = (value: string) => value.toLowerCase().replace(/[^a-z0-9._]/g, '')

/** Invite code — forces uppercase, drops spaces and hyphens people paste in. */
export const inviteMask = (value: string) => value.toUpperCase().replace(/[^A-Z0-9]/g, '')

/** Collapse runs of whitespace to a single space. Used on blur, not on change. */
export const collapseSpaces = (value: string) => value.replace(/\s+/g, ' ')