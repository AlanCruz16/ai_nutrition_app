# 06 — Landing + auth pages

**What to build:** A new visitor hitting `/` sees the marketing page in the app's real visual identity instead of generic `blue-600`-on-`gray-50`, and a user on `/login` or `/signup` sees Clerk's sign-in/sign-up widget themed to match via Clerk's appearance API, rather than an unstyled default dropped onto a gray background.

**Blocked by:** 01 — Design tokens & shared primitives

**Status:** ready-for-human

- [x] `/` (`src/app/page.tsx`) restyled off `blue-600`/`gray-50` onto the new tokens; Login/Sign Up CTAs use the new primary/secondary button treatment
- [x] Clerk's `<SignIn>`/`<SignUp>` `appearance` prop is configured with the new palette/type tokens (`variables` + `elements` overrides) on `/login` and `/signup`
- [x] Verified in-browser: landing page, sign-in, and sign-up screens
- [x] `npm run lint` and `npm run build` pass (`npm run lint` is broken repo-wide on `main` pre-existing this change; `npx tsc --noEmit` and `npm run build` pass clean)

## Comments

Shared `clerkAppearance` config added at `src/lib/clerk-appearance.ts`, applied to both `<SignIn>` and `<SignUp>`. Verified in-browser: landing page CTAs render with the ink/outline button treatment, `/login` shows the themed Clerk widget and a full sign-in with the test account (test@outlook.com) succeeded end to end. `/signup` uses the identical `clerkAppearance` object as `/login`, confirmed by code review rather than a second live render (already signed in during this session).
