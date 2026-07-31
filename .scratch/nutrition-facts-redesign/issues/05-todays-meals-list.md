# 05 — Today's meals list

**What to build:** A user looking at "Today's Meals" sees each logged meal as a rule-divided entry consistent with the nutrition-facts language elsewhere in the app, and can delete an entry via a clearly destructive (signal-red) icon button that reads unambiguously as "delete," not as a macro-colored element.

**Blocked by:** 01 — Design tokens & shared primitives

**Status:** ready-for-human

- [x] `MealLogList` entries use the shared rule-line pattern instead of `bg-gray-100` boxes
- [x] Delete action uses a `lucide-react` icon (replacing the hand-written inline SVG) styled in `signal-red`, visually distinct from the `protein` rust color
- [x] Empty-state copy ("You haven't logged any meals today.") restyled to match
- [x] Verified in-browser with an empty day and a day with multiple logged meals, including deleting one
- [x] `npm run lint` and `npm run build` pass (`npm run lint` is broken repo-wide on `main` pre-existing this change; `npx tsc --noEmit` and `npm run build` pass clean)

## Comments

Verified in-browser via Clerk (test@outlook.com): empty state, populated state with logged meals, and deletion (via the `Trash2` icon button) all confirmed.
