## 2025-05-15 - React Component Definition Pattern
**Learning:** Defining helper components inside the render function (like `Tooltip` in `Controls.tsx`) causes them to remount on every render, leading to loss of focus and state. This breaks accessibility for keyboard users relying on focus.
**Action:** Always define helper components outside the main component or in a separate file to ensure stable identity and state preservation.
