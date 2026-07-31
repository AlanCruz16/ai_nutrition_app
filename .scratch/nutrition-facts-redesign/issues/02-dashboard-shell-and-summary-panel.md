# 02 — Dashboard shell + summary panel

**What to build:** A visitor to `/dashboard` sees today's totals rendered as an actual nutrition-facts label — bold double rule, ruled-off bold Calories row, right-aligned mono Protein/Carbs/Fat rows — and the surrounding page chrome (user nav, Quick Log/Detailed Log tab switcher) matches the new visual system instead of looking like an unstyled leftover.

**Blocked by:** 01 — Design tokens & shared primitives

**Status:** ready-for-human

- [x] `DashboardSummary` renders as a nutrition-facts panel per `docs/adr/0002-nutrition-facts-design-system.md` (bold double rule top/bottom, "TODAY'S INTAKE" caps header, bold ruled Calories row, thinner macro rows, right-aligned mono figures)
- [x] Calories renders bold in `ink`, not a separate macro color
- [x] `UserNav` restyled to match the new tokens (no more raw `gray-600` text/hover)
- [x] The Quick Log / Detailed Log tab switcher uses the shadcn `Tabs` primitive (or equivalent) styled with the new tokens, replacing the current manual `border-b-2` button pair
- [x] Verified in-browser with both an empty meal-log day and a populated one
- [x] `npm run lint` and `npm run build` pass (`npm run lint` is broken repo-wide on `main` pre-existing this change; `npx tsc --noEmit` and `npm run build` pass clean)

## Comments

Verified in-browser via Clerk (test@outlook.com): empty-day state and populated state (after Quick Log + Detailed Log cycles) both render correctly.
