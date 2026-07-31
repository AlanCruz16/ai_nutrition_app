# 04 — Detailed Log flow

**What to build:** A user building a batch recipe in Detailed Log — selecting a saved recipe, describing a batch, describing their portion, optionally saving it as a new recipe, then analyzing — sees a form that matches the new visual system, with a clear visual distinction between the primary "Analyze Meal" action and the secondary "Save as Recipe" action instead of today's arbitrary purple/green buttons.

**Blocked by:** 01 — Design tokens & shared primitives

**Status:** ready-for-human

- [x] Recipe `<select>`, batch/portion textareas restyled with the new tokens (via shadcn `Select`/`Input` where applicable)
- [x] "Save as Recipe" / recipe-name input / "Save" use a secondary/outline button treatment, visually distinct from the primary "Analyze Meal" button
- [x] Loading, error, and results states match ticket 03's treatment (shared `ResultsCard`)
- [x] Verified in-browser: selecting a saved recipe, saving a new recipe, and a full analyze → log cycle
- [x] `npm run lint` and `npm run build` pass (`npm run lint` is broken repo-wide on `main` pre-existing this change; `npx tsc --noEmit` and `npm run build` pass clean)

## Comments

Verified in-browser via Clerk (test@outlook.com): saved a "Chili Batch" recipe, reselected it from the styled `Select`, filled in portion, analyzed, and logged — full cycle works end to end.
