## 2026-01-31 - [Accessible Tooltips in Forms]
**Learning:** Placing interactive tooltips inside `<label>` elements creates invalid HTML (if using block elements) and can cause accessibility conflicts (nested interactive elements).
**Action:** Use `<span>` for tooltip containers if nested in labels, or preferably move tooltips outside the label to avoid event bubbling issues.
