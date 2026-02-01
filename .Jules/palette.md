## 2024-10-27 - Accessible Tooltip Pattern
**Learning:** Simple `div` tooltips showing on hover exclude keyboard and screen reader users.
**Action:** Use a reusable component with `role="button"`, `tabIndex={0}`, and `aria-label` on the container, ensuring the visual text is hidden from screen readers to prevent duplication.
