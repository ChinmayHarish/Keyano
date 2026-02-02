## 2026-02-02 - [Accessible Tooltip Pattern]
**Learning:** Inline helper components cause React state issues and linting errors. Hover-only tooltips are inaccessible to keyboard users.
**Action:** Extract helpers to separate files. Use `tabIndex={0}`, `:focus-within` CSS, and `aria-describedby` with `useId` for fully accessible tooltips.
