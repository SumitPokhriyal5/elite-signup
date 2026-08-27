# Elite Signup Wizard — Improvement Log

Front-end replication of the signup flow from **Elite** (`com.pro.nubpack`).

The brief asked for visual and functional parity, and explicitly invited
identifying "details, interactions, usability issues, or edge cases" worth
fixing. This document separates the two: what was replicated exactly, and what
was deliberately changed, with the reasoning for each change.

---

## Replicated verbatim

Nothing below was redesigned. Where the app and good practice disagreed, the
app won unless the disagreement is listed in the next section.

- Pure black canvas (`#000000`), no gradients or elevation in the wizard
- The stacked button pair: solid white primary, outlined secondary beneath it
- Uppercase field labels above outlined inputs, helper copy below
- `E•` wordmark top-left, `GETTING READY` top-right
- Every screen heading and helper string, word for word, including
  `"Name, please, for the party check!"` and its quotation marks
- The `EARLLY IS ICONIC` typo on the invite screen — the following line jokes
  about it, so correcting it would break the joke
- Both manifesto blocks and the Terms body, with `PARTY` in accent purple
- Poppins throughout; accent purple used only as a highlight, never as body text
- The screen order: splash → terms → email → OTP → name → username → age →
  pronouns → invite

---

## Deliberate changes

### 1. Disabled buttons look disabled

The app renders a disabled `NEXT` at full white with only the label greyed. It
reads as enabled, so people tap a dead control and conclude the app is broken.

Now: 32% opacity plus a hairline border. Unambiguous at a glance.

### 2. Progress indication

Four consecutive near-identical screens with no endpoint feels open-ended.
Added `Step N of 4` with an animated bar, shown only on the four
`GETTING READY` steps — the email, OTP and invite screens sit outside the
counted wizard and don't display it.

### 3. Pronouns is a selector, not a text box

The app's own helper text reads *"Select the pronouns that feel right for
you"* — under a free-text input. The copy and the control contradict each
other, and free text produces data nothing downstream can use.

Now: chips for the six common options, exclusive handling for
`Prefer not to say`, a two-selection cap, and a validated custom entry for
anyone the list doesn't cover. The helper text is now true.

### 4. Under-18 is a gate, not a suggestion

The app is 18+ and accepts any number in the age field without comment.

Now: numeric-only input, 18–100 accepted, and 13–17 routes to a dedicated
screen that explains the requirement. An inline error would simply invite
editing the digit, which defeats the purpose. Under 13 stays an inline
`Please enter a valid age.` — at that point a typo is likelier than a real
user. The rejected value is cleared from state rather than silently retained.

### 5. OTP screen rebuilt

The single highest-friction screen in the original. It masked the digits as
dots, had no auto-advance, no paste support, no resend cooldown, no error
state, and printed *"a code has been sent to your@email"* **below** the
buttons, where it can't help anyone who mistyped their address.

Now: visible digits, auto-advance, backspace-to-previous, arrow-key
navigation, six-digit paste into any box, auto-submit on completion, a 30s
resend cooldown with a live counter, a 5-minute expiry, three attempts before
a 30s lockout, and the destination address moved above the input with an
inline `Change` link.

### 6. Terms acceptance requires exposure

`ACCEPT` was live on arrival, so the terms could be accepted without being
scrolled. Dense all-caps at tight leading is also close to unreadable.

Now: the button unlocks only after the text has been scrolled to the end
**and** a checkbox is ticked, with a live hint naming whichever condition is
still outstanding. Line-height and tracking raised for the all-caps block, and
the full terms — which the app never shows — open in a modal.

### 7. Reading order on the email screen

`PROCEED` sat above the newsletter checkbox, placing a decision after its own
submit control. The checkbox now comes first.

### 8. Username availability

The app validates nothing until final submission, so a taken name surfaces
four screens later. Now checked 500ms after typing stops, with distinct
checking / available / taken / unreachable states and two tappable
suggestions when taken. The check is race-safe: a result is only displayed if
it belongs to the string currently in the field.

### 9. Irreversible input gets a confirmation

The name field says *"Cannot be changed later"* and then lets you walk past it.
`NEXT` now opens a confirmation showing the exact value that will be saved.

### 10. A desktop layout

The app is mobile-only, and stretching that layout to a 1440px browser leaves
roughly 60% of the screen as empty black. Below 640px the mobile layout is
reproduced exactly, including the pinned footer. From 640px it becomes a
centered card; from 1024px, a split view with the animated gradient mesh and
cycling manifesto on the left.

### 11. Determinate splash progress

The app's launch button reads `LOADING` and gives no indication of progress.
It now fills with an accent wash across the same duration — a known wait feels
shorter than an unknown one. Returning within the same session skips it.

### 12. A way back from the email screen

The only screen in the flow with no exit. Added `BACK` to the terms screen.

### 13. State survives a refresh

Six screens of input were lost to an accidental reload. Wizard state now
persists to `sessionStorage`, route guards prevent deep-linking past your
actual progress, and a `beforeunload` prompt fires once real profile data
exists — but not before, since nobody minds losing a half-typed email.

### 14. A global error surface

No global alerting was observed. Added a two-tier system: **banners** for
recoverable, step-specific failures (email already registered, rate limited,
submission failed) that persist until resolved, and **toasts** for transient
global ones (connection lost, server error) that auto-dismiss.

---

## Accessibility

Not in the brief, but the difference between a demo and a product.

- Real `<label>` on every field — never a placeholder standing in for one
- Errors linked with `aria-describedby` and announced via `aria-live`
- Focus moves to the heading on step change; position announced separately so
  it isn't read twice
- Enter submits from any field — the primary button is associated to the form
  by `id`, since it renders in the pinned footer outside it
- Modals trap focus, close on `Esc`, and restore focus to their trigger
- Every interactive target is at least 44×44px
- All body text meets WCAG AA on black; accent purple is used only for
  highlights and links, never body copy
- `prefers-reduced-motion` removes confetti, blob drift and slide transitions
- Complete keyboard path from splash to success

---

## Known limitations

- Front-end only. All async is a mock service with fixed latency and fixtures;
  no request is made off the page.
- The Terms text is written for this exercise, not supplied by Elite.
- Landing and profile screens beyond the wizard are out of scope.
- Reference material was the Play Store listing plus screenshots of the live
  flow, so exact pixel metrics are inferred rather than measured from source.

---

## Test fixtures

| Input | Behaviour |
|---|---|
| OTP `123456` | Verifies |
| `taken@elite.test` | Already registered |
| `error@elite.test` | Server error |
| Usernames `vaibhav`, `himanshusoni`, `test` | Taken |
| `admin`, `elite`, `party` | Reserved |
| `PARTY30` / `VIBE20` / `ELITE10` | +30 / +20 / +10 HVT |
| `EXPIRED1` | Expired code |

In development, `Ctrl+Shift+D` opens a panel that forces network, server,
rate-limit and conflict failures, enables 5× latency, and jumps to any screen.