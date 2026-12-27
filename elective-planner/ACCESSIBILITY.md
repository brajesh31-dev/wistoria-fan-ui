# Accessibility: Elective Planner

Generated buttons include credits and aria-pressed, no explicit focus restore after redraw. Rejected choices remain enabled; use remaining/count text.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#electives` | `HTMLDivElement` |  |
| `#clear` | `HTMLButtonElement` |  |

Native keyboard behavior applies; summary is separate from status, not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. These are review criteria, not formal full compliance.

[Markup](index.html) · [Styles](elective-planner.css) · [Testing](TESTING.md)
