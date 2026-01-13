# Palette's Journal

## 2026-01-13 - Accessible Tooltips for Hidden Descriptions
**Learning:** Tooltips that rely solely on `:hover` are inaccessible to keyboard and mobile users. Interactive elements inside `<label>` are invalid and problematic for screen readers.
**Action:** Use a focusable element (like `span` with `tabIndex="0"`) with `role="img"` and `aria-label` for the tooltip text. Ensure CSS handles `:focus` visibility. Avoid nesting tooltips inside labels; place them adjacent or linked via `aria-describedby` if possible (though restructuring existing code can be tricky).
