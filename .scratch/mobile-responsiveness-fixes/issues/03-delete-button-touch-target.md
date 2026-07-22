# 03 — Enlarge meal-list delete button touch target

**What to build:** The icon-only delete (trash) button on each "Today's Meals" entry meets the ~44px touch-target guideline, instead of the current 36×36px shadcn `Button` `size="icon"` default.

**Blocked by:** None — can start immediately

**Status:** ready-for-human

- [x] The delete button in `MealLogList` uses a touch-target size of at least ~44×44px — `size="icon-lg"` (40px) plus an explicit `size-11` (44px) override on this instance only
- [x] `signal-red` destructive styling and the `lucide-react` trash icon are unchanged
- [x] No other `size="icon"` button usages in the app are affected — override applied via `className` on this single instance only
- [ ] Verified in-browser at 375px, 390px, and 428px that the button is comfortably tappable and visually consistent with the rest of the row — **not done**: Chrome browser automation extension wasn't connected in this session, needs a manual pass
- [x] `npm run lint` and `npm run build` pass
