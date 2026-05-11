# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this project is

CMO Academy is a learning "academy" for practical AI utilisation, aimed at individuals, teams, and enterprises. The product is a lite web app with three audience surfaces — public, self-serve learner, and live workshop / facilitator — plus a "Sherpa" guide concept that will accompany learners through self-directed routes and practical exercises.

Both the curriculum content and the learning experience are being built. The Obsidian vault material is **illustrative, not canonical** — see "Content model" below.

## Stack

- **Next.js 16.2.6** (App Router, TypeScript, Turbopack), **React 19.2**, **Tailwind v4**, **shadcn/ui** (Base UI backend, base-nova preset)
- **Supabase** for auth, DB, and (eventually) progress / governance / search. Project ref: `fazdbecnxwgkvbxwlrfn`. Region: ap-south-1.
- **pnpm** package manager
- **Vercel** target for deployment (no custom config yet — Next.js defaults work)

### Next.js 16 — things that have changed from training-era knowledge

The scaffold's `AGENTS.md` warns of this. Read `node_modules/next/dist/docs/` before assuming an API.

- **Middleware is now Proxy.** The file is `proxy.ts` at the project root and exports a `proxy` function. Our Supabase session refresh lives in `proxy.ts` → `src/lib/supabase/proxy.ts`.
- **`cookies()` is async.** Always `await cookies()` — see `src/lib/supabase/server.ts`.
- Other functions like `headers()` may also have changed; check the bundled docs before writing new server code.

## Commands

```bash
pnpm dev      # local dev server
pnpm build    # production build (also runs typecheck)
pnpm lint     # eslint
pnpm start    # run prod build
```

There is no test runner yet.

## Code layout

```
/proxy.ts                       # Next 16 Proxy (was middleware.ts) — Supabase session refresh
/src/app/                       # App Router pages
  /page.tsx                     # public landing
  /about/page.tsx               # public about
  /login/                       # magic-link sign-in
  /auth/callback/route.ts       # Supabase OAuth/OTP code exchange
  /learn/                       # self-serve surface (auth-gated)
  /workshop/                    # facilitator surface (auth-gated; role gate TODO)
/src/lib/
  /env.ts                       # validated env access
  /supabase/{client,server,proxy}.ts   # @supabase/ssr factories
  /content/                     # content abstraction (see below)
/src/components/ui/             # shadcn primitives
```

## Content model — deliberately unsettled

The original planning docs in the Obsidian vault advocated for markdown-as-canonical, but that **is not a settled decision**. Practical exercises and a dynamic Sherpa probably want richer structure than YAML + prose.

The app talks to content only through `src/lib/content/provider.ts` (a `ContentProvider` interface). The current implementation is `stub.ts` — hand-typed seed data. Swap it for markdown / DB / CMS in `src/lib/content/index.ts` when the direction is chosen.

Do not couple pages or components to the stub data shape beyond what the `ContentProvider` interface exposes.

## Supabase setup

- **Schema isolation:** all Academy tables live in the dedicated `cmo_academy` schema, not `public`. The shared Supabase project has ~90 tables from other apps in `public` — do not put Academy tables there.
- **Migrations** are applied via the Supabase MCP (`apply_migration`). The first migration is `cmo_academy_init` and creates `cmo_academy.profiles` (linked to `auth.users` with RLS, auto-populated by a trigger on signup).
- **Exposed schemas:** for the @supabase/ssr client to read `cmo_academy`, the schema must be added to the project's PostgREST exposed-schemas list. Set this in Supabase dashboard → Project Settings → API → "Exposed schemas" (add `cmo_academy` alongside `public`). Without this, queries against `cmo_academy.*` return 404 from the REST API.
- **Auth:** magic-link email OTP via `signInWithOtp`. Callback route at `/auth/callback`. Email templates and the redirect URL allowlist need configuring in the Supabase dashboard (`http://localhost:3000/auth/callback` and the eventual production URL).
- **RLS on every new Academy table.** Always enable RLS and write policies — do not rely on the schema name for security.

### Security flag (unresolved)

24 unrelated tables in the `public` schema have **RLS disabled** and are exposed to the publishable key. They include `messages`, `documents`, `sessions`, `strava_activities`, `vault_*` and others. None are Academy tables, but they share the project and key. Owner should triage before this app is exposed publicly. Do not auto-enable RLS without writing policies (would block all access).

## What's out of scope (from the original planning docs — still mostly valid)

- Full LMS features (rigid lockstep gates, SCORM, certificates, badges)
- Heavyweight authoring CMS
- Slide-authoring workflows
- Cohort analytics, quiz engine, formal assessment
- Comments, forums, or discussion features

If a request starts to imply "build a training-software company," the scope is wrong — push back.

## Illustrative source material (Obsidian vault)

Treat these as **inspiration and prior thinking**, not specs to implement:

- `/Users/monkeyclaw/Obsidian Vault/CMOAcademy/Product/` — earlier MVP spec, canonical content schema, hosting plan
- `/Users/monkeyclaw/Obsidian Vault/CMOAcademy/Programme/` — syllabus, module spine
- `/Users/monkeyclaw/Obsidian Vault/CMOAcademy/Modules/`, `Delivery/`, `Research/`, `Publishing/`

The current 5-module spine (high-output colleague → draft/critique/revise → grounded research → debate panel → supervised execution) is a reasonable starting point but may evolve as content gets built.

## Working norms

- Tailwind v4 + the shadcn base-nova Button does **not** support `asChild`. To make a `<Link>` look like a button, use `buttonVariants()` from `@/components/ui/button` as a className, not `<Button asChild>`.
- Any client component using `useSearchParams` must be wrapped in `<Suspense>` (Next 16 prerender check is strict).
- New Supabase tables: dedicated schema (`cmo_academy`), RLS enabled, write policies, migrations via MCP.
- Environment variables live in `.env.local` (gitignored). Keep `.env.local.example` in sync with required keys.
