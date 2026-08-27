# Elite — Signup Wizard

A responsive web replication of the signup flow from **Elite** (`com.pro.nubpack`),
built for a frontend engineering assessment.

Front-end only. Every async call hits a mock service with fixed latency and
deterministic fixtures — nothing leaves the page.

- **Demo:** _add your deployed URL_
- **Walkthrough:** _add your recording link_
- **Spec:** [`docs/SPEC.md`](docs/SPEC.md)
- **What was changed and why:** [`docs/IMPROVEMENTS.md`](docs/IMPROVEMENTS.md)

---

## Scope

Nine screens: splash → terms → email → OTP → four profile steps → invite →
success, plus an under-18 block screen.

The four steps under the `GETTING READY` header — name, username, age,
pronouns — are the wizard proper. Email and OTP gate it; the invite screen
submits it.

---

## Stack

| Concern | Choice | Why |
|---|---|---|
| Build | Vite 6 | Fast, no config to fight |
| UI | React 18 + TypeScript (strict) | — |
| Styling | Tailwind CSS v4 | Tokens live in `@theme`, no `tailwind.config.js` |
| Forms | react-hook-form + zod | Uncontrolled inputs, schema-owned error copy |
| Routing | react-router-dom v7 | Data router — needed for `useBlocker` |
| Motion | framer-motion | Directional step transitions, reduced-motion aware |
| Font | Poppins via `@fontsource` | Self-hosted, no external request |

No component library. Every primitive is in `src/components/ui`.

---

## Getting started

```bash
npm install
npm run dev          # http://localhost:5173
```

| Script | Does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Typecheck then production build |
| `npm run preview` | Serve the production build |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |

---

## Routes

| Path | Screen |
|---|---|
| `/` | Splash |
| `/terms` | Terms gate |
| `/signup/email` | Email + newsletter |
| `/signup/otp` | OTP verification |
| `/signup/name` | Step 1 of 4 |
| `/signup/username` | Step 2 of 4 |
| `/signup/age` | Step 3 of 4 |
| `/signup/pronouns` | Step 4 of 4 |
| `/signup/invite` | Invite code + submit |
| `/signup/blocked` | Under-18 gate |
| `/welcome` | Success |

You can't deep-link past your actual progress — guards redirect to the furthest
step legitimately reached. State persists to `sessionStorage`, so a refresh
mid-wizard resumes rather than restarts.

### Dev-only routes

Dynamically imported, so they're absent from the production bundle.

| Path | Purpose |
|---|---|
| `/dev/tokens` | Every design token rendered |
| `/dev/ui` | All primitives in every state |
| `/dev/validation` | Asserts every validation message fires |

`Ctrl+Shift+D` opens a panel that forces network / server / rate-limit /
conflict failures, enables 5× latency, jumps to any screen with guards
satisfied, and shows live wizard state.

---

## Structure

```
src/
├── components/
│   ├── layout/       ScreenShell · SplitLayout · WizardHeader · BrandMark · GradientMesh
│   └── ui/           Button · TextField · OtpInput · ChipSelect · Checkbox
│                     Toast · Banner · Modal · ProgressBar · Spinner · Confetti
├── dev/              TokenPreview · UiGallery · ValidationHarness · DevPanel
├── features/signup/
│   ├── WizardContext.tsx      state + sessionStorage
│   ├── WizardLayout.tsx       transitions, exit guard, beforeunload
│   ├── StepScreen.tsx         shared step template
│   ├── schemas.ts             every validation rule and message
│   ├── useStepNavigation.ts   flow traversal
│   └── steps/                 the seven form screens
├── hooks/            useCountdown · useDebouncedValue · useScrolledToEnd · …
├── lib/              cn · routes · constants · masks · terms
├── pages/            Splash · Terms · Blocked · Welcome · NotFound
├── router/           route table · guards · layouts
├── services/         mockApi
└── index.css         @theme tokens + base layer
```

### Conventions

- `@/` aliases `src/`
- Paths come from `lib/routes.ts` — never hardcode a route string
- Timings and limits come from `lib/constants.ts` so the DevPanel can scale them
- Validation copy lives in the zod schemas, never inline in a component
- `sessionStorage` only — no `localStorage`

---

## Design tokens

Declared once in `src/index.css`. Tailwind generates the utilities directly.

```
--color-*    bg surface raised line fg fg-helper fg-muted fg-disabled
             accent accent-dim success danger warning
--text-*     splash heading brandbar label field helper error btn manifesto
--spacing-*  field(56) btn(58) otp(48) gutter(24)
--radius-*   field(10) card(14)
```

See them at `/dev/tokens`.

---

## Validation

Every field validates on blur first, then live on change once touched —
never mid-keystroke on a field you haven't left. All rules and copy are in
`src/features/signup/schemas.ts`; `/dev/validation` asserts each message fires.

Notable behaviours:

- Age, username and invite filter non-permitted characters at the keystroke
- Name deliberately does **not** — the "can't contain numbers" error has to be
  reachable
- Whitespace-only input is rejected on every text field
- Username and invite code are checked asynchronously, debounced, and race-safe:
  a result is only shown if it belongs to the string currently in the field
- 13–17 routes to a block screen rather than showing a dismissible error

---

## Test fixtures

| Input | Behaviour |
|---|---|
| OTP `123456` | Verifies |
| `taken@elite.test` | Already registered → banner |
| `error@elite.test` | Server error → toast |
| `vaibhav`, `himanshusoni`, `test` | Username taken |
| `admin`, `elite`, `party` | Reserved |
| `PARTY30` / `VIBE20` / `ELITE10` | +30 / +20 / +10 HVT |
| `EXPIRED1` | Expired code |

---

## Responsive

| Breakpoint | Layout |
|---|---|
| `< 640px` | Mobile app layout reproduced 1:1, footer pinned |
| `640–1023px` | Centered card, footer inline |
| `≥ 1024px` | Split view — animated mesh and cycling manifesto on the left |

Landscape phones un-pin the footer so it can scroll.

---

## Accessibility

Real labels on every field, errors linked with `aria-describedby` and announced
live, focus moved to the heading on step change, Enter submits from any field,
focus-trapped modals, 44px minimum targets, WCAG AA contrast on all body text,
and `prefers-reduced-motion` honoured throughout. Full keyboard path from splash
to success.

---

## Deployment

`vercel.json` rewrites all paths to `index.html` — required, since the router
uses real paths and a refresh on `/signup/email` would otherwise 404. Netlify
users want `public/_redirects` instead.

```bash
npm run build && npm run preview   # verify, then
vercel --prod
```

---

## Limitations

- No backend. Account creation is simulated.
- The Terms text was written for this exercise, not supplied by Elite.
- Screens beyond the wizard (feed, profile, party hosting) are out of scope.
- Reference material was the Play Store listing plus screenshots of the live
  flow, so measurements are inferred rather than taken from source.