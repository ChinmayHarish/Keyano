## 2025-01-26 - Form Accessibility and Tooltips
**Learning:** React components defined inside another component's render function cause state resets and performance issues, which is caught by linters. Fixing this by moving the component out also presents an opportunity to improve accessibility (adding `tabIndex`, `role`, and `aria-label`).
**Action:** Always define helper components outside the main component. When creating custom tooltips, ensure they are keyboard accessible and have appropriate ARIA roles.
