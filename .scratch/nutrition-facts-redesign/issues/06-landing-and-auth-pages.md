# 06 — Landing + auth pages

**What to build:** A new visitor hitting `/` sees the marketing page in the app's real visual identity instead of generic `blue-600`-on-`gray-50`, and a user on `/login` or `/signup` sees Clerk's sign-in/sign-up widget themed to match via Clerk's appearance API, rather than an unstyled default dropped onto a gray background.

**Blocked by:** 01 — Design tokens & shared primitives

**Status:** ready-for-agent

- [ ] `/` (`src/app/page.tsx`) restyled off `blue-600`/`gray-50` onto the new tokens; Login/Sign Up CTAs use the new primary/secondary button treatment
- [ ] Clerk's `<SignIn>`/`<SignUp>` `appearance` prop is configured with the new palette/type tokens (`variables` + `elements` overrides) on `/login` and `/signup`
- [ ] Verified in-browser: landing page, sign-in, and sign-up screens
- [ ] `npm run lint` and `npm run build` pass
