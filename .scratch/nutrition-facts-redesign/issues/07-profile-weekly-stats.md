# 07 — Profile weekly stats

**What to build:** A user viewing their weekly nutrition profile sees the calorie trend, macro distribution, protein trend, and carb trend charts colored with the same protein/carbs/fat tokens used everywhere else in the app, so a color in a chart means the same macro it means on the dashboard — replacing today's unrelated hardcoded hex palette.

**Blocked by:** 01 — Design tokens & shared primitives

**Status:** ready-for-agent

- [ ] recharts `Bar`/`Pie` colors on `/profile` remapped to the `protein`/`carbs`/`fat` tokens (removing the hardcoded `#0088FE`/`#00C49F`/`#FFBB28`/`#FF8042` values)
- [ ] Stat cards on `/profile` restyled with the new tokens (replacing `bg-white shadow-sm border-gray-100`)
- [ ] Verified in-browser with both populated weekly data and the empty-data state
- [ ] `npm run lint` and `npm run build` pass
