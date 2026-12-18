<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

---

# AGENTS.md — Blood Donation Application (Frontend)

> Produced from a full repository audit on 2026-12-18. Every claim below is backed by inspected source files in this repository. Items marked **Not Implemented** are assignment requirements that do not exist in code yet — never document or assume them as working.
>
> **Note:** The blocks at the top of this file are auto-generated and re-added by `next dev`. Preserve them; do not delete them to "clean up" the file.

---

## 1. Project Overview

**Project name:** Blood Donation Application — Frontend
**Purpose:** Connect voluntary blood donors with people and hospitals that need blood. The public site lets visitors learn about donation, search donors, browse pending donation requests, and contact the organization. Registered users (Donor / Volunteer / Admin) manage profiles, donation requests, funding, and platform administration from a private dashboard.

**Current state:** Early scaffold. A polished public landing page exists. There is **no authentication, no dashboard, no API client, no other routes, and no backend wiring** yet. The backend repository (`../blood-donation-backend`) currently contains configuration only and no source code.

**Companion repositories (workspace layout):**

```
Blood Donation Site/
├── blood-donation-frontend/   ← this repository (Next.js App Router)
├── blood-donation-backend/    ← separate repository (Express + MongoDB)
└── AGENTS.md                  ← short workspace-level project overview
```

## 2. Technology Stack (verified)

| Layer | Package | Installed version | Notes |
|---|---|---|---|
| Framework | `next` | 16.5.3 | App Router, Turbopack, `cacheComponents` enabled |
| UI library | `react` / `react-dom` | 19.3.1 | React 19 |
| Language | `typescript` | 5.9.3 | `strict: true`, `noEmit` |
| Styling | `tailwindcss` | 4.3.3 | CSS-first config (`@theme` in `globals.css`), no `tailwind.config.js` |
| Tailwind bundler | `@tailwindcss/turbopack` | 4.3.3 | Wired through `next.config.ts` loader rules |
| Animation CSS | `tw-animate-css` | 1.5.0 | Imported in `globals.css` |
| Component kit | `shadcn` | 4.24.1 | Style `base-nova`, baseColor `neutral`; provides `shadcn/tailwind.css` |
| Primitives | `@base-ui/react` | 1.9.0 | Base UI `Button` (uses the `render` prop pattern) |
| Styling helper | `class-variance-authority` | 0.7.1 | `cva` variants in `components/ui/*` |
| Class merge | `cn` | 0.5.2 | Re-exported from `lib/utils.ts` (this project imports `cn` from the `cn` package, **not** `clsx`/`tailwind-merge`) |
| Icons | `lucide-react` | 1.94.0 | Only icon library in use |
| Linting | `eslint` + `eslint-config-next` | 10.x / 16.5.3 | Flat config (`eslint.config.mjs`) |

**Assignment stack that is NOT installed yet** (do not assume it exists — install only when the feature that needs it is being implemented):

- `better-auth` (auth), `axios` (HTTP client), `react-hook-form` + `zod` (forms/validation), `framer-motion` or `aos` (animations — optional), `sonner` (toasts), any charting library (admin dashboard charts — optional), `jspdf`/`html2pdf` (PDF search results — optional).

**Payment:** Stripe only (backend-side). SSLCommerz must never be added to this project.

## 3. Actual Directory Structure

```
blood-donation-frontend/
├── AGENTS.md                  # this file (contains auto-generated Next.js blocks + audit docs)
├── README.md                  # still the default create-next-app template — must be rewritten
├── package.json               # scripts: dev / build / start / lint
├── package-lock.json
├── next.config.ts             # experimental.agentFeedback, cacheComponents, partialPrefetching, Turbopack CSS loader
├── next-env.d.ts              # generated
├── tsconfig.json              # path alias "@/*" -> "./*"
├── eslint.config.mjs          # flat config: next/core-web-vitals + next/typescript
├── components.json            # shadcn/ui configuration (style: base-nova)
├── .gitignore
├── app/
│   ├── layout.tsx             # root layout: Geist fonts, <html>/<body>, metadata
│   ├── page.tsx               # the ONLY page: public landing page ("/")
│   ├── globals.css            # Tailwind v4 CSS-first theme (oklch tokens, light + dark)
│   └── favicon.ico
├── components/
│   ├── site-header.tsx        # sticky public navbar (client component, mobile menu)
│   ├── site-footer.tsx        # public footer
│   └── ui/
│       └── button.tsx         # shadcn/Base UI Button + `buttonVariants` export
├── lib/
│   └── utils.ts               # `export { cn } from "cn"`
├── public/                    # default create-next-app SVGs (unused by current UI)
└── node_modules/              # installed
```

**There is no** `app/(auth)`, `app/dashboard`, `app/api`, `middleware.ts`/`proxy.ts`, `hooks/`, `types/`, `lib/api.ts`, test directory, or `.env*` file. Do not reference them as if they exist.

## 4. Important File Responsibilities

| File | Responsibility | Evidence-based notes |
|---|---|---|
| `app/layout.tsx` | Root layout. Loads `Geist` + `Geist_Mono` via `next/font/google`, sets `metadata` (title template `%s \| Blood Donation`), renders `<body className="min-h-full flex flex-col">`. | Uses the Next 16 global helper `LayoutProps<"/">` — **no import required**. No providers (auth, theme, toaster) are mounted yet. |
| `app/page.tsx` | Landing page: hero, "How it works" (3 steps), "Featured" placeholder, "Contact" section. | Server component. Hero buttons are `<a href="#join">` / `#featured` anchors — **they are not wired to `/register` or `/search-donors` yet**, which the assignment requires. Contact details are placeholder values (`.example` domain, fake phone). |
| `app/globals.css` | Design system. Tailwind v4 `@import`s (`tailwindcss`, `tw-animate-css`, `shadcn/tailwind.css`), `@theme inline` token mapping, `:root` / `.dark` oklch variables, sidebar + chart color tokens already defined, base layer resets, `scroll-behavior: smooth`. | Sidebar tokens exist but **no sidebar component exists**. No custom `@font-face`; fonts come from `next/font`. |
| `components/site-header.tsx` | `"use client"` sticky header with logo, anchor nav links, "Join as Donor" CTA, and a mobile hamburger menu (`useState`). | Links are in-page anchors (`#home`, `#join`, `#featured`, `#contact`). Assignment navbar (logo / donation requests / login / avatar dropdown) is **not implemented**. |
| `components/site-footer.tsx` | Footer with brand, blurb, anchor links, copyright. | Server component. Assignment wants useful links + theme-relevant footer — partially met. |
| `components/ui/button.tsx` | shadcn/Base UI `Button` with `cva` variants (`default`, `outline`, `secondary`, `ghost`, `destructive`, `link`) and sizes (`xs`…`icon-lg`). Exports `Button` and `buttonVariants`. | Uses Base UI's `render={<a />}` prop for anchor buttons — follow this pattern instead of `asChild`. |
| `lib/utils.ts` | Single re-export: `export { cn } from "cn"`. | Import `cn` from `@/lib/utils` in new code. |
| `next.config.ts` | `experimental.agentFeedback: true`, `cacheComponents: true`, `partialPrefetching: true`, Turbopack rule mapping `*.css` → `@tailwindcss/turbopack`. | `cacheComponents` changes runtime API rules — see §5. |
| `components.json` | shadcn CLI config: `style: base-nova`, `rsc: true`, `iconLibrary: lucide`, aliases `@/components`, `@/components/ui`, `@/lib`, `@/hooks`. | Use `npx shadcn add <component>` so new UI components match this style. |

## 5. App Router Architecture & Next.js 16 Rules (critical)

This project runs **Next.js 16.5.3**, which differs from older Next.js in ways that break common patterns. Official docs live in `node_modules/next/dist/docs/` — read the relevant page there before writing code.

1. **`cacheComponents: true` is enabled.**
   - `fetch` is **not cached by default** and **blocks rendering** until it resolves. Either wrap fetching components in `<Suspense>` or opt into `"use cache"`.
   - Runtime APIs (`cookies()`, `headers()`, `searchParams`, `params`) accessed in a component **must be wrapped in `<Suspense>`** (or handled via `"use cache: private"`). Reading them outside a Suspense boundary produces a blocking-prerender build/dev error. This directly affects session checks for private routes.
2. **`middleware.ts` is deprecated → use `proxy.ts`.** The file convention and exported function are renamed to `proxy`, and it always runs on the Node.js runtime (setting `runtime` in it fails the build). Prefer route-level checks over proxy.
3. **Global type helpers:** `PageProps<'/route'>` and `LayoutProps<'/route'>` are global — never import them (see `app/layout.tsx`).
4. **Partial Prefetching** is enabled: the router prefetches each route's App Shell (including session data derived from `cookies()`/`headers()`).
5. **Turbopack is the bundler** (`next build` shows "Next.js 16.5.3 (Turbopack)"). CSS loading is explicitly routed through `@tailwindcss/turbopack` in `next.config.ts` — do not add a Tailwind v3 JS config.
6. **`experimental.agentFeedback` / AGENTS.md blocks:** the `<!-- BEGIN:nextjs-agent-* -->` blocks at the top of this file are rewritten by `next dev`. Keep them in the file.
7. **Static output today:** `next build` currently emits only `/` and `/_not-found` (both static prerendered).

## 6. Route and Page Inventory (current)

| Route | File | Rendering | Status |
|---|---|---|---|
| `/` | `app/page.tsx` | Static (prerendered) | Implemented — landing page |
| `/_not-found` | generated | Static | Default |

**Assignment-required routes — all Not Implemented:** `/login`, `/register`, `/search-donors`, `/blood-donation-requests` (public list), `/blood-donation-requests/:id` (private details), `/funding`, `/contact` (as route — currently an in-page section), `/dashboard`, `/dashboard/profile`, `/dashboard/my-donation-requests`, `/dashboard/create-donation-request`, `/dashboard/all-users`, `/dashboard/all-blood-donation-request`.

## 7. Components and Layout Architecture

**Current pattern:** no shared route groups. `app/page.tsx` composes the page from three presentational pieces:

```
<SiteHeader />  →  <main className="flex-1">…sections…</main>  →  <SiteFooter />
```

- Public chrome components live in `components/` (`site-header.tsx`, `site-footer.tsx`), UI primitives in `components/ui/`.
- Layout works because `app/layout.tsx` body is `flex flex-col min-h-full` and the page root is a fragment with `<main className="flex-1">` — keep this structure when adding pages so the footer sticks to the bottom.
- `site-header.tsx` is a client component (mobile menu state); everything else is a server component by default.

**Planned by the assignment (not built):** a responsive **sidebar** dashboard layout (no top navbar inside the dashboard), a public navbar with logo / donation requests / login / (after login) funding links + avatar dropdown, and route groups such as `app/(public)` and `app/(dashboard)/dashboard`. If you introduce them, keep `components/ui/*` as the only place for primitives and avoid duplicating header/footer variants.

## 8. Authentication and Authorization Flow

**Status: Not Implemented.** There is no auth library installed, no session provider, no protected route, no token storage, and no login/register page.

**Target flow (from the assignment + chosen stack):** Better Auth (frontend package `better-auth` is not yet installed) with a MongoDB adapter on the backend, JWT/role-based authorization for APIs, roles `admin | volunteer | donor`, default role `donor`, default status `active` (admin can `block`/`unblock`).

Hard requirements that any implementation must satisfy:

- **Session must persist across reload.** A logged-in user must **not** be redirected to `/login` when reloading any private route (assignment explicitly penalizes this).
- **No 404/500/CORS errors on reload of any route** in production.
- Route protection must not cause a flash-redirect loop: read the session once (Suspense-wrapped under `cacheComponents`) and render a loading state until resolved.
- Enforcement belongs on the **backend** as well — hiding buttons in the UI is not authorization.
- Blocked users must be prevented from creating donation requests (backend check).

## 9. API Integration Strategy

**Status: Not Implemented.** There are zero `fetch`/`axios` calls and no `NEXT_PUBLIC_*` variables.

Planned conventions to follow when adding them:

- Create a single API client module (e.g. `lib/api.ts`) that reads the backend base URL from `process.env.NEXT_PUBLIC_API_URL`, attaches the auth token/cookie, and centralizes error handling. Do not scatter absolute URLs through components.
- Backend runs separately (Express, default `http://localhost:5000` in development) — every request is cross-origin, so the backend must allow the frontend origin via CORS. Never hardcode the production URL in multiple files.
- Use Next Route Handlers (`app/api/**/route.ts`) only if a Next-side proxy/BFF is genuinely needed; the assignment's API surface belongs to the Express backend.
- All sensitive keys stay server-side. Only `NEXT_PUBLIC_`-prefixed values reach the browser, and they are inlined at build time.

## 10. State Management and Data Flow

**Status:** No global state library installed and none required today. The only state is local `useState` in `site-header.tsx`.

Guidance for upcoming work:

- Server components + server-side data fetching should be the default (Next 16 App Router).
- Keep client state local; add a lightweight client store only when cross-tree sharing appears (auth session is the most likely candidate).
- Derived data (filtered donation request lists, dashboard stats) should be computed in the component or server layer, not duplicated into state.

## 11. Form Validation Strategy

**Status: Not Implemented.** `react-hook-form` and `zod` are **not installed**.

Assignment forms that will need it: registration (email, name, avatar upload → ImageBB, blood group, district, upazila, password, confirm_password), login, profile edit (email read-only), create/edit donation request, search donors, funding amount, contact form.

Planned: `react-hook-form` + `zodResolver` with Zod schemas shared or mirrored from the backend; inline field errors; password and confirm_password must match. Avatar upload goes to ImageBB — never send the image to the frontend env or store credentials client-side beyond the intentionally public ImageBB key policy decided at implementation time.

## 12. UI Design System and Component Conventions

- **Tokens:** all colors/radii come from `app/globals.css` oklch CSS variables (`--primary`, `--muted`, `--border`, `--chart-1..5`, `--sidebar-*`). Use Tailwind token classes (`bg-primary`, `text-muted-foreground`, `border-border`) — never hardcoded hex colors.
- **Theme:** light + dark blocks exist; there is no theme toggle/provider yet.
- **Typography:** Geist Sans/Mono via `next/font`; heading style is `text-3xl sm:text-4xl font-semibold tracking-tight` — the assignment requires this heading style to stay consistent across all sections. Keep `text-base leading-7 text-muted-foreground` for body copy.
- **Buttons:** always use `components/ui/button.tsx` (`Button` or `buttonVariants`). Anchor buttons use `render={<a href="…" />}` (Base UI pattern), not `asChild`.
- **Spacing/layout:** section container convention is `mx-auto max-w-6xl px-4 sm:px-6 lg:px-8`, sections separated by `border-t border-border`, vertical rhythm `py-16 md:py-24`. Cards are `rounded-xl border border-border bg-card p-6`.
- **Icons:** `lucide-react` only. Icon-in-tinted-box pattern: `flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary`.
- **Responsiveness:** mobile-first; header uses `hidden md:flex` / `md:hidden` toggles. Every new page must work at 360px → desktop.
- **New shadcn components:** `npx shadcn add <name>` (config in `components.json`), then place under `components/ui/`.
- **Design quality bar:** the assignment rejects "gobindo" (messy) design — maintain consistent card heights, equal grid gaps, aligned baselines, and pleasing color contrast.

## 13. Environment Variables

**Current state: none.** No `.env*` file exists and no `process.env` reference exists in source.

Rules for adding them:

- Browser-exposed values **must** be prefixed `NEXT_PUBLIC_` (inlined at `next build`; changing them after build has no effect).
- Expected eventually: `NEXT_PUBLIC_API_URL` (Express base URL), optionally `NEXT_PUBLIC_IMAGEBB_API_KEY` only if the decision is made to upload avatars from the client (prefer backend-proxied upload so the key stays server-side).
- Never put Stripe secret keys, MongoDB URIs, JWT secrets, Gemini keys, or ImageBB keys intended to be private in this repo.
- Commit `.env.example` (placeholder values only) and keep `.env` gitignored (`.gitignore` already covers `/node_modules`, `/.next`, etc. — extend it for `.env*`).

## 14. Development Commands

```bash
npm install        # install dependencies
npm run dev        # Next dev server (Turbopack) → http://localhost:3000
npm run build      # production build (verified passing)
npm run start      # serve the production build
npm run lint       # eslint (verified passing)
npx tsc --noEmit   # type check (verified passing)
```

## 15. Build and Deployment Instructions

- **Verified 2026-12-18:** `npm run build` succeeds → routes `/` and `/_not-found`, both static. `npx tsc --noEmit` and `npm run lint` pass with no errors.
- Build log warning: *"Next.js ignored package-lock.json in /home/shahidul because it is outside the current Git repository"* — **root cause verified:** a stray `/home/shahidul/package-lock.json` sits in the home directory (no `.git` there) and Next.js scans upward to it. The file is unrelated to this project; the warning is harmless and `build_exit=0`. Fix options: set `turbopack.root` in `next.config.ts` to the repo path, or ignore it. Do not delete the home-directory file (not ours).
- Deployment target for the assignment is a static/hosted frontend (e.g. Vercel/Netlify) with the API base URL provided as `NEXT_PUBLIC_API_URL` at build time. Set env vars in the host's dashboard **before** building.
- Production acceptance criteria from the assignment: live link loads without errors, no CORS/404/504, no errors on reload from any route, private routes survive reload with the session intact.

## 16. Existing Features — Implementation Status

| Feature | Status |
|---|---|
| Public landing page (hero, how-it-works, featured placeholder, contact section, footer) | **Implemented** |
| Responsive public navbar + mobile menu (anchor links) | **Implemented** (anchor-based; not the assignment navbar) |
| Design tokens / light-dark CSS theme | **Implemented** (no toggle yet) |
| shadcn/Base UI `Button` primitive | **Implemented** |
| Hero CTAs routed to `/register` and `/search-donors` | **Not Implemented** (currently `#` anchors) |
| Registration / Login pages | **Not Implemented** |
| Better Auth / session handling | **Not Implemented** |
| Dashboard with responsive sidebar | **Not Implemented** |
| Profile page (view/edit, email immutable) | **Not Implemented** |
| Create / edit / delete / view donation requests | **Not Implemented** |
| Donor search page (blood group + district + upazila) | **Not Implemented** |
| Public donation request list + private details + donate modal | **Not Implemented** |
| Funding page + Stripe checkout | **Not Implemented** |
| AI chatbot UI | **Not Implemented** |
| Bangladesh district/upazila data integration | **Not Implemented** |
| Charts/statistics on dashboard | **Not Implemented** |
| PDF download of search results (optional) | **Not Implemented** |
| Framer Motion / AOS animations (optional) | **Not Implemented** |
| Tests | **Not Implemented** (none exist) |

## 17. Assignment Requirement Traceability (full project table)

Source: the Blood Donation Application assignment text supplied with this task. **No copy of the assignment document exists in the workspace** (only `README.md` and `AGENTS.md` are present) — re-check against the original before implementing. `missing` = the file/module does not exist in the repository. Statuses: Implemented / Partially Implemented / Not Implemented / Needs Verification. **Evidence rule: a requirement is only "Implemented" when working code was inspected.**

| # | Requirement | Expected behavior | Frontend files | Backend files | Status |
|---|---|---|---|---|---|
| 1 | User roles (Donor / Admin / Volunteer) | Roles exist; default `donor` on registration; admin created by DB edit; volunteer sees only allowed actions | `components/auth/*` (missing), `app/dashboard/*` (missing) | `src/modules/users/*`, `src/middlewares/role-guard.ts` (missing) | Not Implemented |
| 2 | Registration | Fields: email, name, avatar (ImageBB), blood group, district, upazila, password, confirm_password; default role `donor`, status `active` | `app/register/page.tsx`, `lib/api.ts` (missing) | `src/modules/auth/{route,controller,service,repository,validation}` (missing) | Not Implemented |
| 3 | Login | Email + password; navigate to/from register page | `app/login/page.tsx` (missing) | `src/modules/auth/*` (missing) | Not Implemented |
| 4 | User profiles | View/update name, avatar, blood group, district, upazila; edit→save toggle; **email never editable** | `app/dashboard/profile/page.tsx` (missing) | `src/modules/users/*` (missing) | Not Implemented |
| 5 | Donor search | Blood group + district + upazila filter; **no results before submitting** | `app/search-donors/page.tsx`, district/upazila data (missing) | `src/modules/donors/*` (missing) | Not Implemented |
| 6 | Donation request management | Create/edit/delete own requests; pagination; filter by status; status flow `pending → inprogress → done/canceled`; inprogress shows donor name+email | `app/dashboard/create-donation-request/`, `app/dashboard/my-donation-requests/`, `app/dashboard/[id]/edit/`, `components/donation-request/*` (missing) | `src/modules/donation-requests/*` (missing) | Not Implemented |
| 7 | Public pending donation requests | Public page lists **pending** requests only: recipient name, location, blood group, date, time, view button | `app/blood-donation-requests/page.tsx` (missing) | `src/modules/donation-requests` public list endpoint (missing) | Not Implemented |
| 8 | Private request details + donate | All request info; private (not logged in → login page); donate modal with read-only donor name/email; confirm → status `inprogress` | `app/blood-donation-requests/[id]/page.tsx`, donate modal (missing) | `src/modules/donation-requests` donate endpoint (missing) | Not Implemented |
| 9 | Donor dashboard home | Welcome message with name; max **3 recent own** requests as table (hidden if none); "view my all request" button | `app/dashboard/page.tsx` (missing) | list endpoint (missing) | Not Implemented |
| 10 | Admin dashboard home | Welcome + 3 stat cards with icons: total users, total funding, total blood donation requests | `app/dashboard/page.tsx`, `components/dashboard/stat-card.tsx` (missing) | `src/modules/users`, `src/modules/payments` stats (missing) | Not Implemented |
| 11 | Volunteer dashboard | Home same as admin; all-requests page with filter; may **only** update donation status | `app/dashboard/page.tsx`, `app/dashboard/all-blood-donation-request/page.tsx` (missing) | role-guard + status-only service rules (missing) | Not Implemented |
| 12 | User management (admin) | All-users table (avatar, email, name, role, status), status filter, pagination, block/unblock, make volunteer, make admin (3-dot menu) | `app/dashboard/all-users/page.tsx` (missing) | `src/modules/users/*` admin endpoints (missing) | Not Implemented |
| 13 | Funding + Stripe | Give-fund button → Stripe Checkout (test mode); webhook signature verification; funding table (name, amount, date); totals on admin/volunteer dashboards | `app/funding/page.tsx`, give-fund dialog (missing) | `src/modules/payments/*` — `stripe@23.4.0` installed, no code | Not Implemented |
| 14 | AI blood donation chatbot | Answers eligibility, preparation, process, aftercare; always advises consulting a healthcare professional | chatbot widget/component (missing) | `src/modules/chatbot/*` — `@google/generative-ai` installed, no code | Not Implemented |
| 15 | Responsive public homepage | Navbar (logo, donation requests, login / avatar dropdown after auth), banner with "Join as a donor" + "Search Donors" buttons, featured section, contact form + number, footer | `app/page.tsx`, `components/site-header.tsx`, `components/site-footer.tsx` | n/a | Partially Implemented — static landing only; CTAs are `#` anchors, no auth-aware navbar, no contact form |
| 16 | Authentication & JWT security | JWT verification protects private APIs; session persists on reload; logged-in user is never redirected to login on private-route reload | auth provider/session layer (missing), `proxy.ts` (missing) | `src/middlewares/auth.ts`, `JWT_SECRET` declared in `.env.example` only | Not Implemented |
| 17 | Dashboard layout | Responsive **sidebar** layout (no top navbar), full width, works on mobile/tablet | `(dashboard)/layout.tsx` + sidebar component (missing) — sidebar CSS tokens already exist in `globals.css` | n/a | Not Implemented |
| 18 | Blocked-user enforcement | `blocked` users cannot create donation requests (and cannot mutate data) | n/a (UI must also hide/disable) | block-status guard middleware (missing) | Not Implemented |
| 19 | Input validation (both sides) | Zod validation on backend; form validation + confirm_password match on frontend | `react-hook-form`/`zod` not installed | `zod@4.6.7` installed, unused | Not Implemented |
| 20 | Design quality (light/dark, responsive, consistent) | Modern healthcare look, consistent headings/spacing/cards, themes, animations, mobile→desktop | `app/globals.css` tokens exist; no theme toggle, no animations | n/a | Partially Implemented |
| 21 | Loading / empty / error / success states | Skeletons, empty states, toast feedback on every data view | none exist | n/a | Not Implemented |
| 22 | Environment configuration | Frontend config via env vars; MongoDB credentials via env; no secrets in code | no `.env*` file, no `NEXT_PUBLIC_*` usage | `.env.example` (Stripe vars, SSLCommerz removed) + Zod validation in `src/config/env.ts` (Phase 2) | Partially Implemented — backend done; frontend env wiring pending |
| 23 | README (both repos) | Name, purpose, live URL, key features, npm packages | `README.md` = create-next-app default | no README | Not Implemented |
| 24 | Commit history | ≥20 meaningful frontend commits, ≥12 backend commits, descriptive messages | 3 commits (first, Phase 1 docs, Phase 2 docs) | 3 commits (first, Phase 1 docs, Phase 2 foundation) | Not Implemented (below minimums) |
| 25 | Production deployment | Live link works, no CORS/404/504, no errors on reload from any route | not deployed (no live URL supplied) | not deployable (no server) | Needs Verification |
| 26 | District / upazila data | Bangladesh districts & upazilas from github.com/nuhil/bangladesh-geocode | not present | not present | Not Implemented |

**Out of scope by explicit instruction:** email verification, forgot/reset password, social login, SSLCommerz.

## 18. Known Issues and Pending Tasks

1. **Commit history is at 3/20 after Phase 2** — the repo has `.git` (remote `origin` → `github.com/shahidul91325/Blood-Donation-Frontend`) with `first commit`, the Phase 1 docs commit, and this Phase 2 docs commit. The assignment requires ≥20 meaningful, descriptively-messaged frontend commits (and ≥12 on the backend). Commit incrementally with every phase; never commit broken work.
2. **`README.md` is the create-next-app template** — must be replaced with project name, purpose, live URL, key features, and npm packages.
3. **Landing page hero links are placeholders** (`#join`, `#featured`) instead of `/register` and `/search-donors`.
4. **Contact section uses fake data** (`.example` email, fictional phone/address) and has no contact form.
5. **Featured section is an empty-state placeholder** by design (no sample data) — must be replaced with real featured donors/blood banks/stats once the backend exists.
6. **Assignment navbar is missing** (donation requests link, login, avatar dropdown, funding link).
7. **No env var wiring** for the backend base URL (no `.env*` file, no `NEXT_PUBLIC_*` usage anywhere).
8. **Build warning** about `package-lock.json` in `/home/shahidul` (see §15) — caused by an unrelated stray file in the home directory; harmless, build exits 0. Optional fix: `turbopack.root` in `next.config.ts`.
9. **`public/` contains unused default SVGs** from create-next-app.
10. **`lib/utils.ts` re-exports `cn` from the `cn` npm package** — unusual; keep as-is for consistency unless there is a reason to migrate to `clsx` + `tailwind-merge`.
11. **Dark theme exists but no toggle/provider.**
12. **Everything in §17 marked "Not Implemented"** is pending.

## 19. Coding Conventions

- TypeScript strict mode; no `any` without justification. Prefer precise types for API responses and route props (`PageProps<'/…'>`).
- Server Components by default; add `"use client"` only for interactivity (state, effects, event handlers).
- Import aliases: `@/components`, `@/components/ui`, `@/lib`, `@/hooks` (see `tsconfig.json` + `components.json`).
- Named exports for components (`export function SiteHeader()`); default export only for pages/layouts.
- Tailwind utility classes inline; extract repeated section/card patterns into components only when used 3+ times.
- Never hardcode API URLs, colors, or secrets; use env vars and design tokens.
- Validate all user input client-side with Zod (once installed) and mirror backend rules.
- Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` before declaring work complete.
- Keep this file updated when routes, env vars, architecture, or status change.

## 20. Testing and Verification Instructions

No test framework is installed. Until one is added, verify manually:

1. `npm run lint` → no errors.
2. `npx tsc --noEmit` → no errors.
3. `npm run build` → succeeds; inspect the route list.
4. `npm run dev` → check `/` at 360px / 768px / 1280px widths, light and dark, no console errors.
5. After auth exists: reload every private route while logged in (must not bounce to `/login`), and open every route cold in a new tab (no 404/500).
6. After the backend exists: exercise the full flows (register → login → create request → donate → status changes → block user → Stripe test payment) and confirm the backend rejects unauthorized calls (curl without a token must fail).

## 21. Phase 1 Audit Findings (2026-12-18)

### 21.1 Existing functionality (verified working)
- Landing page renders and builds statically; header/footer/button primitives are used consistently.
- Checks green: `npm run build` ✅, `npx tsc --noEmit` ✅, `npm run lint` ✅.
- Git: repository initialized, 1 baseline commit (`fa79c8f first commit`), remote `origin` → `https://github.com/shahidul91325/Blood-Donation-Frontend.git`, 22 tracked files, working tree contains only this AGENTS.md update.

### 21.2 Broken or incomplete features
- Hero CTAs, header nav, and footer links are in-page `#` anchors — they do not navigate to any route.
- "Featured" section is a deliberate empty-state placeholder; contact section shows fake data and has no form.
- Navbar has no auth awareness (no login state, avatar dropdown, or funding link).
- No `NEXT_PUBLIC_API_URL`, no API client, no error/loading/empty states, no theme toggle.

### 21.3 Frontend ↔ backend API mismatches
There is currently **no mismatch to report because neither side has any API surface**: zero `fetch`/`axios` calls in the frontend and zero endpoints in the backend. The real risk is that no contract exists yet. Before Phase 2 coding, agree on the **proposed contract** (defined in `../blood-donation-backend/AGENTS.md` §23): base path `/api`, envelope `{ success, data }` / `{ success, message, errors }`, cookie-session + JWT auth, `page`/`limit` pagination, and shared status/role enums. The frontend must mirror the backend's TypeScript response types exactly — define them once (e.g. `lib/types.ts`) and never duplicate divergent copies.

### 21.4 Missing security controls (frontend scope)
- No session/auth layer → private routes are unprotected; the reload-persistence requirement cannot be met yet.
- No route guard/proxy (`proxy.ts` does not exist) and no redirect-without-flash strategy under `cacheComponents`.
- No input validation (`react-hook-form`/`zod` not installed); password/confirm match unenforced.
- No `.env.example` documenting which `NEXT_PUBLIC_*` keys are allowed (risk of future hardcoded secrets).
- No rate-limit/abuse consideration for client-side retries; no XSS-safe handling yet for user-generated content (request messages, chatbot output) — render as text, never `dangerouslySetInnerHTML`.
- No CSRF strategy defined for the upcoming cookie-based session.

## 22. Design System Direction (Phase 1 decision — apply in all future UI work)

**Direction:** modern healthcare platform — premium, clean, minimal, trustworthy. Not playful, not dense; generous whitespace, restrained color, one strong accent.

- **Typography:** Geist Sans (already loaded). Scale — hero `text-4xl→6xl font-semibold tracking-tight`; section `h2 text-3xl→4xl`; card `h3 text-base→lg`; body `text-base leading-7 text-muted-foreground`; labels/captions `text-sm`. Keep this scale identical across public and dashboard pages.
- **Color:** neutral base with the existing crimson primary (`--primary` ≈ blood red) as the single brand accent; semantic colors only for meaning (success = done/active, warning = pending, destructive = canceled/blocked). Use design tokens exclusively — no hex literals. Charts use `--chart-1..5`. Verify text contrast ≥ 4.5:1 in **both** themes.
- **Spacing rhythm:** section `py-16 md:py-24`, container `max-w-6xl` (dashboard `max-w-7xl`), grid gap `gap-6`, card padding `p-6`, form field spacing `space-y-4`. Consistent vertical rhythm everywhere.
- **Cards:** `rounded-xl border border-border bg-card` with equal height in grids (`grid auto-rows-fr` or flex stretch), hover lift `transition-all hover:shadow-lg` (subtle), icon in `size-10 rounded-lg bg-primary/10 text-primary`.
- **Forms:** visible labels above inputs, `h-10` inputs with `focus-visible:ring`, inline `text-destructive text-sm` errors, consistent primary/ghost button pair (reuse `components/ui/button.tsx` — never restyle buttons per page).
- **Tables:** muted header row, `hover:bg-muted/50` rows, status shown as colored badge pills, horizontal scroll or stacked-card fallback on mobile, pagination controls below.
- **Dashboard:** responsive **sidebar** (tokens already in `globals.css`) collapsing to an off-canvas drawer under `lg`; stat cards with icon + big count + title; charts with the chart tokens.
- **Themes:** light + dark via the existing `:root`/`.dark` tokens; add a provider/toggle in the frontend-foundation phase (dependency to be added then, e.g. `next-themes`).
- **Animations:** `framer-motion` for section/card entrance (fade + 8px rise, 300–400 ms, staggered ≤ 80 ms), route transitions subtle only, table rows no animation. Always respect `prefers-reduced-motion`; never animate layout in ways that hurt CLS/accessibility.
- **States:** every data view ships with skeleton loader, empty state (icon + explanation + CTA), error state with retry, and toast feedback (`sonner` when installed).
- **Responsive:** mobile-first; verify at 360 / 768 / 1024 / 1440 px. Touch targets ≥ 44 px. Navbar → drawer, tables → cards, dashboard sidebar → off-canvas.

## 23. Implementation Roadmap (established in Phase 1)

Order is deliberate; do not start a phase before the previous one is verified (checks green + AGENTS.md updated + conventional commit created).

| Phase | Scope | Key outputs |
|---|---|---|
| **1** | Audit & architecture documentation (this phase) | Both AGENTS.md updated, traceability table, design direction, roadmap — **done** |
| **2** | Backend foundation | `src/` modular skeleton, config + env validation, Mongo connection, `app.ts`/`server.ts`, CORS from `FRONTEND_URL`, central error handler, Zod helper, `/api/health`, npm scripts, ESLint config — **done (2026-12-18; ESLint config deferred — needs new deps)** |
| **3** | Auth & users (backend) | Better Auth + JWT, register/login/me, roles/status, block guard, profile update (email immutable), admin bootstrap via DB |
| **4** | Frontend foundation | Design system per §22, theme provider + toggle, API client + shared types, public navbar (auth-aware), dashboard sidebar layout, register/login pages, session provider with reload-safe private routes (`proxy.ts`) |
| **5** | Donation requests | Backend module (CRUD, status transitions, volunteer rules, pagination/filter) + donor dashboard pages + public list/details + donate modal |
| **6** | Admin & volunteer | Stats endpoints, all-users management, all-blood-donation-request, role-restricted UI, dashboard charts |
| **7** | Search + location data | `donors` module, search page, district/upazila dataset from bangladesh-geocode |
| **8** | Funding (Stripe) | `payments` module: checkout session → webhook (raw body + signature) → idempotent status update → history + totals; funding page UI |
| **9** | AI chatbot | Gemini module + disclaimer prompt, floating chat widget |
| **10** | Polish & delivery | Animations, skeletons/empty/error states, READMEs, optional PDF/charts, production deployment, commit-count audit (≥20/≥12), final acceptance pass |

**Phase exit checklist (every phase):** run lint + type-check + build (frontend) / type-check (backend) → update AGENTS.md status tables → `git status` → stage only relevant files (never `.env`, `node_modules`, `.next`, `dist`) → `docs:`/`feat:`/`fix:` commit → verify `git log -1 --oneline` + `git status` → report changed files, check results, commit hashes, remaining issues. **Never push unless explicitly asked.**

---

## Instructions for Future AI Agents

Read this file **before** making any change in this repository.

1. Inspect the relevant existing files first; do not assume structure from training data — this is **Next.js 16** (see §5 and `node_modules/next/dist/docs/`).
2. Follow the established architecture: route groups, `components/ui` for primitives, design tokens for styling, a single API client for network calls.
3. Do not add dependencies unless the feature being implemented requires them; prefer the already-installed stack (Tailwind 4, shadcn base-nova, Base UI, lucide).
4. Do not create duplicate components, duplicate business logic, or hardcoded/fake production data.
5. Never expose secrets; only `NEXT_PUBLIC_` values may reach the client.
6. Preserve existing working functionality — especially the passing build, lint, and type checks.
7. Avoid unrelated changes and scope creep; implement the smallest complete solution.
8. Use TypeScript properly, validate inputs, and handle errors (both client-side feedback and server error responses).
9. Follow the naming/style conventions in §12 and §19.
10. Run `npm run lint`, `npx tsc --noEmit`, and `npm run build`; report results honestly.
11. Update this AGENTS.md whenever routes, components, env vars, architecture, or implementation status change.
12. Keep the auto-generated `<!-- BEGIN:nextjs-agent-* -->` blocks intact.

**Before implementing a feature:** inspect relevant files → state the plan and the files to change → implement the smallest complete solution → verify → summarize changed files, test/build results, required env vars, and unresolved issues.
