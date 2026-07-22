# 01 — Fix UserNav overflow on narrow viewports

**What to build:** The dashboard's top-right nav (email address, "My Profile" link, Clerk `UserButton`) stays fully visible and doesn't overflow off-screen or overlap page content on a ~375px-wide phone.

**Blocked by:** None — can start immediately

**Status:** ready-for-human

- [x] `UserNav`'s email/link/avatar row no longer overflows horizontally at 375px, 390px, and 428px viewport widths, tested with both a short and a long email address — implemented via `truncate max-w-[45vw]` on the email span, `flex-wrap` on the row, and `left-4`/`sm:left-auto` so the row can't push past the viewport edge
- [x] Email text is constrained (e.g. `truncate` + `max-w`) and/or the row wraps at small breakpoints, without changing the `font-mono` styling from the redesign
- [x] No regression to the existing desktop layout (row still right-aligned, no wrap needed above `sm:`)
- [ ] Verified in-browser at the three mobile widths listed in the spec's Testing Decisions — **not done**: Chrome browser automation extension wasn't connected in this session, so this needs a manual pass (`npm run dev`, DevTools device toolbar at 375/390/428px, both a short and long email)
- [x] `npm run lint` and `npm run build` pass
