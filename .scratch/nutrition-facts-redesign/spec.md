Originally published as [GitHub issue #2](https://github.com/AlanCruz16/ai_nutrition_app/issues/2), before the issue tracker was switched to local markdown. Copied here so this feature's spec and tickets live together per `docs/agents/issue-tracker.md`.

## Problem Statement

The app looks like generic default Tailwind — white cards, `shadow-md`, `rounded-lg`, ad hoc `blue-600`/`purple-600`/`green-600` buttons repeated independently in every component. It doesn't feel like a nutrition-specific product, and the same piece of data (a macro) uses a different, unrelated color depending on which screen you're looking at: the daily summary, the meal-log entries, the analysis results card, and the weekly charts on `/profile` all pick their own colors with no relationship to each other. A user tracking protein/carbs/fat can't build a mental color association for a macro because it isn't consistent.

Separately, the codebase already has a full shadcn/ui CSS-variable theme configured (`components.json`, `globals.css`) that nothing actually uses — every component hand-rolls its own Tailwind instead, so the same card/button markup is duplicated five times with no shared source of truth.

## Solution

Redesign the app's visual identity around a "Nutrition Facts" vernacular: the daily summary is restyled to look like an actual FDA nutrition-facts label (bold double rules, stacked right-aligned numerals), on a crisp white-label palette where every macro has one fixed color used everywhere it appears — the dashboard, the results card, the meal log, and the weekly charts. Replace the ad hoc hand-rolled Tailwind with real shadcn/ui primitives (Button, Card, Input, Tabs, Select) so there's one definition of each UI element instead of five copies. Full design decisions are recorded in `docs/adr/0002-nutrition-facts-design-system.md`.

## User Stories

1. As a user opening the dashboard, I want today's calorie/protein/carb/fat totals to read like a nutrition-facts label, so that the numbers feel authoritative and easy to scan at a glance.
2. As a user viewing my daily summary, I want Calories to visually stand out as the headline figure (bold, ruled off), so that I can immediately see it without hunting for it among the macros.
3. As a user viewing any screen that shows protein, carbs, or fat, I want each macro to always use the same color, so that I build a mental shortcut for "this color = protein" regardless of which page I'm on.
4. As a user analyzing a meal in Quick Log, I want the "Analyze Meal" button and the resulting nutrition card to look like they belong to the same visual system as the rest of the app, not a separately-styled block.
5. As a user filling out Detailed Log, I want the "Save as Recipe" and "Save" actions to be visually distinguishable from the primary "Analyze Meal" action (e.g. as a secondary/outline style) rather than an arbitrary unrelated color (currently purple/green with no meaning).
6. As a user reviewing today's logged meals, I want each meal entry to use the same rule-line visual language as the daily summary panel, so the list feels like part of the same label system rather than plain gray boxes.
7. As a user deleting a logged meal, I want the delete action to be clearly marked as destructive (a distinct red, different from the protein color) so I don't confuse it with a macro indicator.
8. As a user viewing my weekly profile stats, I want the bar/pie chart colors to match the same protein/carbs/fat colors used everywhere else in the app, so a color in a chart means the same thing as that color on the dashboard.
9. As a user landing on the marketing/welcome page (`/`), I want the page to reflect the app's actual visual identity instead of generic `blue-600` links on a `gray-50` background, so my first impression matches the product I'm about to use.
10. As a user signing in or signing up, I want the Clerk auth widget to visually match the rest of the app (via Clerk's `appearance` theming), so the first screen I see doesn't look like an unstyled default dropped onto the page.
11. As a user on any screen, I want to see consistent iconography (e.g. a proper trash icon for delete) instead of a mix of raw inline SVG and no icons elsewhere.
12. As a user reading any button or label in the app, I want consistent typography (a condensed bold face for big stat numbers, a plain body face for text, a monospace face for aligned numeric data), so the app doesn't feel like it's using the Next.js starter font by default.
13. As a user on a small/mobile screen, I want all of the above to remain fully responsive and legible, since the app currently targets a centered single-column layout at `max-w-2xl`.
14. As a user relying on keyboard navigation, I want visible focus states on the redesigned buttons/inputs/tabs, since shadcn primitives are being adopted specifically to standardize this.
15. As a developer maintaining this app after the redesign, I want every color/radius/spacing decision to live in one token source (`globals.css` + Tailwind theme), so a future palette change doesn't require hunting through every component file.
16. As a developer maintaining this app after the redesign, I want shared shadcn primitives (`src/components/ui/*`) instead of five independent copies of the same button/card markup, so a future style tweak is a one-file change.

## Implementation Decisions

- **Design tokens** — replace the current unused shadcn neutral/oklch theme in `src/app/globals.css` with the new palette as CSS variables: `paper #FAFAF7` (background), `ink #1A1A1A` (text/rules/primary buttons), `protein #B3492B`, `carbs #C98F1D`, `fat #5E6E39`, `signal-red #D93025` (destructive actions only — kept visually distinct from `protein`). Calories is not given its own color; it renders bold in `ink`, matching a real nutrition label's headline-row treatment. Border radius tokens move to near-zero across the theme (replacing the current `rounded-lg`/`rounded-md`/`rounded-full` usage) as the deliberate layout signature.
- **Typography** — swap `Geist`/`Geist Mono` (`src/app/layout.tsx`) for Archivo (condensed bold weight for large stat numerals, regular/medium for body and headings) and IBM Plex Mono (tabular numeric alignment in the summary panel and meal-list rows), loaded via `next/font/google`.
- **Signature component** — `DashboardSummary` (`src/components/DashboardSummary.tsx`) is rebuilt as a nutrition-facts panel: bold double rule top/bottom border, "TODAY'S INTAKE" caps header, a bold ruled-off Calories row, then thinner Protein/Carbs/Fat rows with right-aligned mono figures and hairline dividers between them.
- **Rule-line system reuse** — `MealLogList` (`src/components/MealLogList.tsx`) entries and `ResultsCard` (`src/components/ResultsCard.tsx`) reuse a smaller version of the same rule/divider treatment instead of `bg-gray-100` boxes, so the same visual grammar appears at every scale.
- **Chart recoloring** — `src/app/profile/page.tsx`'s recharts `BarChart`/`PieChart` colors (currently hardcoded `#0088FE`/`#00C49F`/`#FFBB28`/`#FF8042`, unrelated to the rest of the app) are remapped to the `protein`/`carbs`/`fat` tokens so chart color and dashboard color mean the same macro.
- **Component library adoption** — install shadcn/ui `Button`, `Card`, `Input`, `Tabs`, `Select` via the shadcn CLI into `src/components/ui/` (already configured for this in `components.json`: `new-york` style, `cssVariables: true`). Migrate `QuickLog`, `DetailedLog`, `MealLogList`, `ResultsCard`, `DashboardSummary`, and the dashboard tab switcher (`src/app/dashboard/page.tsx`) off hand-rolled Tailwind blocks and onto these primitives, restyled with the new tokens.
- **Icons** — adopt `lucide-react` (already a dependency, currently unused) as the icon system; replace the inline SVG trash icon in `MealLogList` with the equivalent `lucide-react` icon, and use it elsewhere primary actions need an icon (e.g. nav, delete).
- **Landing page** — `src/app/page.tsx` restyled off `blue-600`/`gray-50` onto the new token system; copy stays functionally the same (Login/Sign Up CTAs).
- **Auth UI theming** — `src/app/login/page.tsx` and `src/app/signup/page.tsx` pass the new palette/type tokens into Clerk's `<SignIn>`/`<SignUp>` `appearance` prop (`variables` + `elements` overrides) instead of leaving Clerk's default styling on a plain `bg-gray-100` wrapper.
- **Dark mode** — explicitly out of scope for this pass (see Out of Scope). The existing unused `.dark` block in `globals.css` is left as-is or removed as part of the token cleanup, but no new dark-mode design work happens here.
- No Convex schema, query/mutation, or API route changes are required — this is a pure presentation-layer change. `src/app/api/analyze-meal/route.ts` and all of `convex/` are untouched.
- See `docs/adr/0002-nutrition-facts-design-system.md` for the full rationale and rejected alternatives (ledger/logbook direction, appetite/plate direction, warm kraft-paper palette, retokenize-in-place instead of adopting shadcn).

## Testing Decisions

- This repo has no configured test suite (per `CLAUDE.md`), and this is a pure visual/CSS/markup change with no new business logic — so no automated tests are being added as part of this work.
- Verification is: `npm run lint` and `npm run build` must pass (the build also deploys the Convex backend via `npx convex deploy --cmd 'next build'`, so a clean build is a meaningful signal nothing broke).
- Manual browser walkthrough (`npm run dev`) of every affected screen/state before calling this done: `/` (landing), `/login`, `/signup`, `/dashboard` in both the Quick Log and Detailed Log tabs, with both an empty meal-log state and a populated one (to check the nutrition-facts panel and meal-list rule system render correctly in both), and `/profile` with and without weekly data (to confirm chart recoloring and the empty-state copy still read correctly).
- Since shadcn primitives are being adopted specifically for consistency, spot-check keyboard focus visibility on the new Button/Input/Tabs/Select instances as part of the manual walkthrough.

## Out of Scope

- Dark mode (the existing unused `.dark` tokens are not redesigned in this pass — see ADR 0002).
- Any layout/information-architecture change — the single-column card-stack dashboard, the Quick Log / Detailed Log tab structure, and the `/profile` stats-grid layout stay as they are; only their visual styling changes.
- Any new feature, Convex schema change, or API contract change.
- Rebuilding the AI meal-analysis prompt/response handling in `src/app/api/analyze-meal/route.ts`.

## Further Notes

- This spec was produced via a `/grill-with-docs` design session (recorded as `docs/adr/0002-nutrition-facts-design-system.md`) using the `frontend-design` plugin skill for the aesthetic direction.
- A natural follow-up ticket, not part of this spec, is designing and implementing the deferred dark-mode ("chalkboard" ink-on-dark) variant once the light-mode identity has shipped and been used for a while.
- Broken into 7 tracer-bullet tickets via `/to-tickets`: see `issues/01`–`issues/07` in this directory. Ticket 01 is a shared prefactor (design tokens + primitives) that tickets 02–07 each independently depend on.
