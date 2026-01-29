# Palette's Journal

Critical UX and accessibility learnings.

## 2025-01-28 - Accessible Tooltips without State
**Learning:** Using CSS `:focus-within` on a container allows tooltips to be keyboard accessible without needing complex React state management for focus/blur events.
**Action:** Use `.container:focus-within .tooltip { opacity: 1 }` combined with `tabIndex={0}` on the container for lightweight accessible tooltips.
