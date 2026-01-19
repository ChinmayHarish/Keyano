## 2025-02-18 - Accessible Tooltips Pattern
**Learning:** The application relied on CSS `:hover` tooltips which are inaccessible to keyboard and mobile users.
**Action:** Implemented a `Tooltip` component pattern using `role="button"`, `tabIndex={0}`, and `aria-label` for the text, with CSS support for `:focus-visible`. Use this component for all future info icons.
