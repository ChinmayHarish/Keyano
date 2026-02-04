## 2025-02-20 - CSS-Only Accessible Tooltips
**Learning:** Tooltips can be made keyboard-accessible without complex JS state by combining `tabIndex={0}` on the container with `.container:focus-within .content` CSS selectors. This avoids React state overhead for simple visibility toggles.
**Action:** Use this pattern for static info icons to keep the component lightweight while ensuring full a11y support.
