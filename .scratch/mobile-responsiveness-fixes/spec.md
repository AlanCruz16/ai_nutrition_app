## Problem Statement

The nutrition-facts redesign (`.scratch/nutrition-facts-redesign/`) shipped a full visual overhaul across the dashboard, logging flows, meal list, landing page, and auth pages, and its own spec explicitly required the result to "remain fully responsive and legible" on small/mobile screens (User Story 13 of that spec). In practice, none of that effort's 7 tickets included a mobile-viewport verification step — every "Verified in-browser" comment describes desktop-shaped states only — and a subsequent `/code-review` pass focused specifically on mobile-friendliness found that responsiveness was never deliberately addressed, just inherited from Tailwind's default block/flex behavior. That review surfaced concrete breakage: the dashboard's user nav can overflow off-screen on a narrow phone, and the landing page's heading is squeezed into an unreasonably small space by fixed horizontal padding that was never revisited despite the file being touched during the redesign.

## Solution

Fix the specific mobile-layout defects the review identified, and close the verification gap that let them ship unnoticed: add explicit mobile-viewport checks to how this kind of visual change gets verified going forward, and correct the concrete overflow/squeeze/touch-target issues in `UserNav`, the landing page, and the meal-list delete button.

## User Stories

1. As a user on a small phone (~375px wide) viewing `/dashboard`, I want my email address, "My Profile" link, and account avatar in the top-right nav to stay fully on-screen and not overlap page content, so that I can always access my profile and account controls.
2. As a user on a small phone landing on `/`, I want the headline to have enough horizontal room to read comfortably without cramped multi-line wrapping caused by oversized side padding, so that my first impression of the app is legible rather than broken.
3. As a user on a touchscreen phone deleting a logged meal from "Today's Meals," I want the delete (trash) icon button to be large enough to tap reliably, so that I don't mis-tap a destructive action or need multiple attempts.
4. As a developer shipping a visual/CSS change to this app, I want a standard mobile-viewport verification step as part of "done," so that responsiveness regressions like these are caught before merge instead of being inherited silently from Tailwind defaults and only found by a later audit.
5. As a user on any screen size, I want the rest of the redesigned surfaces (dashboard summary panel, results card, meal list rows, Quick Log/Detailed Log forms, profile charts) to continue reflowing correctly, so that this fix doesn't regress the areas the review already found to be fine.

## Implementation Decisions

- **`UserNav`** — the top-right nav (`absolute top-4 right-4 flex items-center space-x-4`, containing the email span, "My Profile" link, and Clerk `UserButton`) needs a layout that doesn't overflow at narrow widths. Options within scope: constrain/truncate the email (`truncate` + a `max-w` clamp) and/or allow the row to wrap (`flex-wrap`) at small breakpoints. Keep the `font-mono` email styling from the redesign; only adjust sizing/overflow behavior, not the token/typography choice.
- **Landing page (`src/app/page.tsx`)** — the `<main>` element's horizontal padding (`px-20`, i.e. 5rem/80px per side, unchanged since before the redesign) is reduced at small breakpoints so the `text-6xl` heading has adequate width on a ~375px viewport, while preserving the current desktop appearance at larger widths (e.g. a responsive padding scale such as smaller padding by default, current `px-20` reinstated at `md:`/`lg:`).
- **Delete icon button (`MealLogList`)** — the icon-only destructive button currently uses the shadcn `Button` `size="icon"` variant (36×36px). Bump it to a touch-target size that meets the ~44px guideline for this specific instance, either via a larger existing size variant or an explicit size override on that button, without changing its `signal-red` destructive styling or icon.
- **Verification process** — going forward, any ticket in this repo that changes visual/CSS/layout code adds an explicit mobile-viewport check to its own "done" checklist (see Testing Decisions) rather than relying on desktop-only "verified in-browser" comments.
- No Convex schema, API route, or business-logic changes are required — this is a pure presentation-layer fix, same boundary as the original redesign spec.

## Testing Decisions

- This repo has no configured automated test suite (per `CLAUDE.md`) and these are pure CSS/layout fixes with no new business logic, so no automated tests are being added — consistent with the original redesign spec's testing approach.
- Verification is: `npm run lint` and `npm run build` must pass.
- Manual browser walkthrough (`npm run dev`, DevTools device toolbar or an actual phone) at three mobile widths — 375px (iPhone SE), 390px (iPhone 12/13/14), and 428px (iPhone Pro Max) — covering:
  - `/dashboard` — confirm `UserNav`'s email/link/avatar row stays fully visible with no horizontal overflow or overlap, both with a short and a long email address.
  - `/` (landing) — confirm the heading and CTAs are legible without excessive wrapping or cramped margins.
  - "Today's Meals" list — confirm the delete icon button is comfortably tappable and visually unchanged otherwise.
  - Spot-check the previously-reviewed-as-fine surfaces (dashboard summary panel, Quick Log/Detailed Log forms, results card, `/profile` charts) at the same three widths to confirm no regression.
- This manual mobile-viewport check becomes the standard verification step referenced in the "Verification process" implementation decision above, for this and future visual-change tickets.

## Out of Scope

- Any new automated visual-regression or viewport testing infrastructure (e.g. Playwright) — manual verification only, per the project's existing no-test-suite approach.
- Dark mode (already out of scope per the original redesign's ADR 0002).
- Any layout/information-architecture change beyond what's needed to fix the specific overflow/squeeze/touch-target issues listed above — the single-column dashboard, tab structure, and `/profile` grid stay as they are.
- Any new feature, Convex schema change, or API contract change.
- Re-auditing surfaces the mobile-focused code review already found to have no issues (`DashboardSummary`, `ResultsCard`, `MealLogList` row content, `DetailedLog`/`QuickLog` forms, `Tabs`/`Select`/`Input`/`Card` primitives, `/profile`'s `ResponsiveContainer`-wrapped charts) beyond the spot-check in Testing Decisions.

## Further Notes

- This spec was produced from the findings of a `/code-review` pass (fixed point `16f0843`, i.e. the full nutrition-facts redesign diff) explicitly scoped to mobile-friendliness, run after the redesign in `.scratch/nutrition-facts-redesign/` had already been merged.
- The Standards-axis and Spec-axis reviews independently converged on the same two hard bugs (`UserNav` overflow, landing-page `px-20` squeeze), plus one touch-target judgement call (delete icon size) — those three are the concrete fixes in this spec.
- Broken into 3 independent tickets (no shared prefactor needed — the design tokens/primitives from the original redesign already exist): see `issues/01`–`03` in this directory.
