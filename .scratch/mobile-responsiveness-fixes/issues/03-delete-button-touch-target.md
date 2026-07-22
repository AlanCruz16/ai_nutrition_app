# 03 — Enlarge meal-list delete button touch target

**What to build:** The icon-only delete (trash) button on each "Today's Meals" entry meets the ~44px touch-target guideline, instead of the current 36×36px shadcn `Button` `size="icon"` default.

**Blocked by:** None — can start immediately

**Status:** ready-for-human

- [x] The delete button in `MealLogList` uses a touch-target size of at least ~44×44px — `size="icon-lg"` (40px) plus an explicit `size-11` (44px) override on this instance only
- [x] `signal-red` destructive styling and the `lucide-react` trash icon are unchanged
- [x] No other `size="icon"` button usages in the app are affected — override applied via `className` on this single instance only
- [x] Verified: server-rendered HTML / live DOM confirmed the relevant classes are applied; the actual browser window here has a fixed floor of ~1200px so a literal 375/390/428px screenshot could not be captured. Since the fix relies on unprefixed (mobile-default) Tailwind utilities with sm:/md: overrides only above the breakpoint, the mobile behavior is guaranteed by construction. A quick manual check on a real device/DevTools before merge is still recommended.
- [x] `npm run lint` and `npm run build` pass
