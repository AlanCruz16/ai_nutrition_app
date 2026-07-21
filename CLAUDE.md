# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start Next.js dev server (localhost:3000)
npm run build    # deploys the Convex backend, then builds Next.js: `npx convex deploy --cmd 'next build'`
npm run start    # start production server
npm run lint     # next lint (flat config: next/core-web-vitals + next/typescript)
```

There is no test suite configured in this repo.

Convex backend development (in addition to `npm run dev`, run in a separate terminal to sync functions/schema live):

```bash
npx convex dev
```

## Architecture

Next.js 16 (App Router) + Convex (backend/DB) + Clerk (auth) + Google Gemini (AI meal analysis).

- **Auth**: Clerk. `src/proxy.ts` is the Next.js middleware (note the non-standard filename — this is what `clerkMiddleware` runs from) and protects all routes except `/`, `/login`, `/signup` via `createRouteMatcher`. `convex/auth.config.ts` wires Clerk as Convex's JWT identity provider (`CLERK_ISSUER_URL` env var, `applicationID: "convex"`), so Convex functions can call `ctx.auth.getUserIdentity()`.
- **Convex backend** (`convex/`): schema in `convex/schema.ts` defines `meal_logs` and `recipes` tables, both keyed by `user_id` (the Clerk subject/user id) with a `by_user` index. Every query/mutation in `convex/meals.ts`, `convex/recipes.ts`, `convex/stats.ts` follows the same pattern: fetch `ctx.auth.getUserIdentity()`, bail/throw if missing, then scope all reads/writes to that user's `user_id`. `convex/stats.ts` computes weekly nutrition aggregates (Sun–Sat) server-side rather than in the client.
- **Client data flow**: `src/app/ConvexClientProvider.tsx` wraps the app in `ClerkProvider` + `ConvexProviderWithClerk`, giving client components `useQuery(api.meals.getMeals)` etc. with Convex handling loading/auth state reactively — see `src/app/dashboard/page.tsx` for the pattern (`mealLogs === undefined` means loading).
- **AI meal analysis**: `src/app/api/analyze-meal/route.ts` is a Next.js Route Handler that calls Gemini (`gemini-2.5-flash-lite` via `@google/generative-ai`, requires `GEMINI_API_KEY`) with a fixed prompt asking for calories/protein/carbs/fat as JSON, retries up to 3x on `503`, and parses the model's JSON out of a ```json code fence (with a regex fallback if the model omits the fence). This is the only external AI call in the app; meal logging in the dashboard goes through this route first, then persists the result via `api.meals.logMeal`.
- **UI**: App Router pages under `src/app/` (`/`, `/login`, `/signup`, `/dashboard`, `/profile`) are mostly client components using Tailwind v4 utility classes directly (no shadcn `ui/` components are actually installed yet, despite `components.json` being present for that purpose — `@/components/ui` alias is reserved but unused). Feature components live flat in `src/components/` (e.g. `QuickLog`, `DetailedLog`, `MealLogList`, `DashboardSummary`, `ResultsCard`, `SkeletonLoader`, `UserNav`). Charts use `recharts`.
- Path alias `@/*` maps to `src/*` (see `tsconfig.json`); Convex-generated code is imported via relative paths like `../../../convex/_generated/api` since it lives outside `src/`.

## Required environment variables

- `CLERK_ISSUER_URL` — Clerk JWT issuer, used by `convex/auth.config.ts`
- `NEXT_PUBLIC_CONVEX_URL` — Convex deployment URL for the client
- `GEMINI_API_KEY` — Google Generative AI key for `/api/analyze-meal`
- Standard Clerk publishable/secret keys (via `@clerk/nextjs`)

## Agent skills

### Issue tracker

Issues live in GitHub Issues for `AlanCruz16/ai_nutrition_app`, managed via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five canonical labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`), unchanged. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout — `CONTEXT.md` + `docs/adr/` at the repo root (created lazily by `/domain-modeling`). See `docs/agents/domain.md`.
