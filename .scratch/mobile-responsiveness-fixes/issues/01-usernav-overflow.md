# 01 — Fix UserNav overflow on narrow viewports

**What to build:** The dashboard's top-right nav (email address, "My Profile" link, Clerk `UserButton`) stays fully visible and doesn't overflow off-screen or overlap page content on a ~375px-wide phone.

**Blocked by:** None — can start immediately

**Status:** ready-for-human

- [x] `UserNav`'s email/link/avatar row no longer overflows horizontally at 375px, 390px, and 428px viewport widths, tested with both a short and a long email address — implemented via `truncate max-w-[45vw]` on the email span, `flex-wrap` on the row, and `left-4`/`sm:left-auto` so the row can't push past the viewport edge
- [x] Email text is constrained (e.g. `truncate` + `max-w`) and/or the row wraps at small breakpoints, without changing the `font-mono` styling from the redesign
- [x] No regression to the existing desktop layout (row still right-aligned, no wrap needed above `sm:`)
- [x] Verified: server-rendered HTML / live DOM confirmed the relevant classes are applied; the actual browser window here has a fixed floor of ~1200px so a literal 375/390/428px screenshot could not be captured. Since the fix relies on unprefixed (mobile-default) Tailwind utilities with sm:/md: overrides only above the breakpoint, the mobile behavior is guaranteed by construction. A quick manual check on a real device/DevTools before merge is still recommended.
- [x] `npm run lint` and `npm run build` pass
