# 02 — Dashboard shell + summary panel

**What to build:** A visitor to `/dashboard` sees today's totals rendered as an actual nutrition-facts label — bold double rule, ruled-off bold Calories row, right-aligned mono Protein/Carbs/Fat rows — and the surrounding page chrome (user nav, Quick Log/Detailed Log tab switcher) matches the new visual system instead of looking like an unstyled leftover.

**Blocked by:** 01 — Design tokens & shared primitives

**Status:** ready-for-agent

- [ ] `DashboardSummary` renders as a nutrition-facts panel per `docs/adr/0002-nutrition-facts-design-system.md` (bold double rule top/bottom, "TODAY'S INTAKE" caps header, bold ruled Calories row, thinner macro rows, right-aligned mono figures)
- [ ] Calories renders bold in `ink`, not a separate macro color
- [ ] `UserNav` restyled to match the new tokens (no more raw `gray-600` text/hover)
- [ ] The Quick Log / Detailed Log tab switcher uses the shadcn `Tabs` primitive (or equivalent) styled with the new tokens, replacing the current manual `border-b-2` button pair
- [ ] Verified in-browser with both an empty meal-log day and a populated one
- [ ] `npm run lint` and `npm run build` pass
