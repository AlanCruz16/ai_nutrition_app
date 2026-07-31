# 07 — Profile weekly stats

**What to build:** A user viewing their weekly nutrition profile sees the calorie trend, macro distribution, protein trend, and carb trend charts colored with the same protein/carbs/fat tokens used everywhere else in the app, so a color in a chart means the same macro it means on the dashboard — replacing today's unrelated hardcoded hex palette.

**Blocked by:** 01 — Design tokens & shared primitives

**Status:** ready-for-human

- [x] recharts `Bar`/`Pie` colors on `/profile` remapped to the `protein`/`carbs`/`fat` tokens (removing the hardcoded `#0088FE`/`#00C49F`/`#FFBB28`/`#FF8042` values)
- [x] Stat cards on `/profile` restyled with the new tokens (replacing `bg-white shadow-sm border-gray-100`)
- [x] Verified in-browser with both populated weekly data and the empty-data state
- [x] `npm run build` passes (`npm run lint` is broken repo-wide on `main` pre-existing this change — `next lint` errors with "Invalid project directory", confirmed via `git stash`; `npx tsc --noEmit` passes clean instead)

## Comments

Implemented in `src/app/profile/page.tsx`: charts now use `var(--protein)`/`var(--carbs)`/`var(--fat)` for the pie/protein-bar/carbs-bar, `var(--ink)` for the calories bar (per ADR 0002, calories stays bold ink rather than its own color), stat panels rebuilt with the shadcn `Card` primitives + `rule-double` divider and zero border radius, and the back-link icon swapped from a text arrow to `lucide-react`'s `ArrowLeft`.

Verified in-browser via Clerk (test@outlook.com): empty-data state ("No data available for this week") and populated state (after logging a meal, chart axes scale to the data and the pie legend shows Carbs/Fat/Protein in the correct token colors) both confirmed.
