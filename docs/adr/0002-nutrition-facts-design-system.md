---
status: proposed
---

# Redesign visual identity around a "Nutrition Facts" vernacular

The UI today is plain default-Tailwind styling (`bg-white`, `bg-gray-100`, ad hoc `blue-600`/`purple-600`/`green-600` buttons) hand-rolled independently per component, while a full shadcn CSS-variable theme already sits in `globals.css` (and `components.json`) completely unused. We ran a `/grill-with-docs` design session and settled on a "Nutrition Facts" direction: the daily summary is restyled to look like an actual FDA nutrition-facts label (bold double rules, stacked right-aligned numerals), on a crisp white-label palette — `paper #FAFAF7`, `ink #1A1A1A`, `protein #B3492B`, `carbs #C98F1D`, `fat #5E6E39`, `signal-red #D93025` reserved for destructive actions only. Calories stays bold ink-black rather than getting its own color, matching how a real label bolds the calories row and leaves macros as supporting rows. Typography is Archivo (condensed bold for stat numerals, regular/medium for body — replacing Geist) paired with IBM Plex Mono for tabular figures. Layout commits to near-zero border radius plus the same thick/thin rule system in place of today's `shadow-md rounded-lg` cards everywhere — the one deliberate aesthetic risk of the redesign.

We're adopting real shadcn/ui primitives (Button, Card, Input, Tabs, Select) as the implementation vehicle rather than continuing to hand-roll duplicated Tailwind per component, since `components.json` is already configured for exactly this and every component currently reimplements the same button/card markup independently. Dark mode is explicitly deferred — the ink-on-paper concept needs its own "chalkboard" variant designed on its own terms, not a mechanical inversion of the existing unused `.dark` tokens.

This is documentation of the decision only; no implementation has happened yet.

## Considered options

- **Design direction** — "Ledger/logbook" (monospace ledger-line entries, single ink accent) and "Appetite-driven/plate" (circular macro-ring, bold food-colored palette) were both considered and rejected in favor of the Nutrition Facts vernacular, as the most literal, subject-specific signature for a *nutrition tracker* rather than a generic health/fitness look.
- **Palette temperature** — warm kraft-paper (`#F2E9D8` background) was considered and rejected in favor of crisp white: the real FDA label is white/black, and white is more legible for a data-entry-heavy app.
- **Component strategy** — retokenizing the existing hand-rolled Tailwind in place (same duplication, just recolored) was considered and rejected in favor of adopting real shadcn/ui primitives, to eliminate the copy-pasted button/card markup across `QuickLog`/`DetailedLog`/`MealLogList`/`ResultsCard`.

## Consequences

- Every component that currently hand-writes `bg-white rounded-lg shadow-md` (`DashboardSummary`, `QuickLog`, `DetailedLog`, `MealLogList`, `ResultsCard`) needs to be touched.
- Chart colors on `/profile` (currently hardcoded `#0088FE`/`#00C49F`/`#FFBB28`/`#FF8042`, unrelated to any other color in the app) get remapped to the same protein/carbs/fat tokens, so a color means the same macro everywhere — dashboard, results, meal list, and charts alike.
- Clerk's `<SignIn>`/`<SignUp>` widgets get re-themed via Clerk's `appearance` prop to match, rather than left as unstyled defaults on a plain gray background.
- `lucide-react` (already a dependency, currently unused — `MealLogList` hand-writes an inline SVG trash icon) becomes the icon system.
- Dark mode remains unimplemented; the existing unused `.dark` block in `globals.css` will need a deliberate "chalkboard" variant designed in a future pass, not a mechanical token inversion.
