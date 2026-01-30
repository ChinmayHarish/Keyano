## 2024-05-22 - Accessible Tooltip Pattern
**Learning:** The existing tooltip implementation relied solely on CSS hover effects on non-interactive elements (`span`), making them completely inaccessible to keyboard and screen reader users.
**Action:** Always implement tooltips using interactive elements (like `<button>`) with `aria-describedby` linking to the content, and ensure visibility on `:focus` as well as `:hover`.
