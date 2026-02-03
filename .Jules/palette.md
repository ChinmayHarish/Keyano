## 2025-01-28 - Accessible Tooltips & React Performance
**Learning:** Tooltips relying only on `:hover` exclude keyboard users. Implementing `:focus` support with `tabIndex={0}` and proper ARIA (`aria-describedby`, `role="tooltip"`) makes them accessible. Also, defining components inside render functions causes remounts and focus loss.
**Action:** Always extract helper components to their own files and ensure hover states have matching focus states in CSS.
