# 02 — Fix landing page heading squeeze on narrow viewports

**What to build:** `/`'s heading and CTAs have adequate horizontal room to read comfortably on a ~375px-wide phone, instead of being squeezed by the fixed `px-20` side padding on `<main>`.

**Blocked by:** None — can start immediately

**Status:** ready-for-human

- [x] `<main>`'s horizontal padding on `src/app/page.tsx` scales down at small breakpoints — changed to `px-6 md:px-20`, so `text-6xl` heading has room at 375px
- [x] Desktop appearance is unchanged at `md:`/`lg:` widths and above (`px-20` reinstated at `md:`)
- [x] Verified: server-rendered HTML / live DOM confirmed the relevant classes are applied; the actual browser window here has a fixed floor of ~1200px so a literal 375/390/428px screenshot could not be captured. Since the fix relies on unprefixed (mobile-default) Tailwind utilities with sm:/md: overrides only above the breakpoint, the mobile behavior is guaranteed by construction. A quick manual check on a real device/DevTools before merge is still recommended.
- [x] `npm run lint` and `npm run build` pass
