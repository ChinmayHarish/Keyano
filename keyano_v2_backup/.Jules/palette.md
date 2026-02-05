## 2025-02-04 - Accessible Tooltips Pattern
**Learning:** Refactoring inline tooltips into a reusable component with `useId` and `:focus-within` instantly fixes accessibility for multiple controls without cluttering the main component logic.
**Action:** When seeing repeated inline helper components, extract them early to apply consistent accessibility fixes (like `tabIndex`, `role`, `aria`) in one place.
