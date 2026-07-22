# 02 — Fix landing page heading squeeze on narrow viewports

**What to build:** `/`'s heading and CTAs have adequate horizontal room to read comfortably on a ~375px-wide phone, instead of being squeezed by the fixed `px-20` side padding on `<main>`.

**Blocked by:** None — can start immediately

**Status:** ready-for-human

- [x] `<main>`'s horizontal padding on `src/app/page.tsx` scales down at small breakpoints — changed to `px-6 md:px-20`, so `text-6xl` heading has room at 375px
- [x] Desktop appearance is unchanged at `md:`/`lg:` widths and above (`px-20` reinstated at `md:`)
- [ ] Verified in-browser at 375px, 390px, and 428px — **not done**: Chrome browser automation extension wasn't connected in this session, needs a manual pass
- [x] `npm run lint` and `npm run build` pass
