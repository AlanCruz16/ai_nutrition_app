# 01 — Design tokens & shared primitives

**What to build:** Establish the app-wide design token system (palette, typography, border radius) and install the shared component primitives every other ticket in this effort builds on. No user-visible page changes in this ticket — it's the prefactor that turns tickets 02–07 into small, isolated styling changes instead of each one inventing tokens ad hoc.

**Blocked by:** None — can start immediately

**Status:** ready-for-agent

- [ ] `src/app/globals.css` defines the new palette as CSS variables — `paper #FAFAF7`, `ink #1A1A1A`, `protein #B3492B`, `carbs #C98F1D`, `fat #5E6E39`, `signal-red #D93025` — replacing the current unused shadcn neutral/oklch theme
- [ ] Border radius tokens are near-zero across the theme
- [ ] `src/app/layout.tsx` loads Archivo (condensed bold for stat numerals, regular/medium for body/headings) and IBM Plex Mono (tabular numeric alignment) via `next/font/google`, replacing Geist/Geist Mono
- [ ] shadcn/ui `Button`, `Card`, `Input`, `Tabs`, and `Select` are installed into `src/components/ui/` via the shadcn CLI and styled with the new tokens
- [ ] A shared "rule-line" / label-row pattern exists (component or reusable class) implementing the bold/thin double-rule divider language from `docs/adr/0002-nutrition-facts-design-system.md`, ready for the nutrition-facts panel and its smaller reuses in later tickets
- [ ] `npm run lint` and `npm run build` pass
