# Accessibility: Assignment Queue

Native task/day and disabled Process/Undo buttons; read first row and last processed separately.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#task` | `HTMLInputElement` | maxlength=45 |
| `#day` | `HTMLInputElement` | type=range, min=1, max=7 |
| `#add` | `HTMLButtonElement` |  |
| `#process` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Native keyboard behavior applies; summary is separate from status, not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. These are review criteria, not formal full compliance.

[Markup](index.html) · [Styles](assignment-queue.css) · [Testing](TESTING.md)
