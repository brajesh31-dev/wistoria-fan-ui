# Accessibility: Schedule Conflicts

Native labelled ranges, overlap text supplements visual track.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLInputElement` | type=range, min=0, max=120 |
| `#ad` | `HTMLInputElement` | type=range, min=15, max=60 |
| `#b` | `HTMLInputElement` | type=range, min=0, max=120 |
| `#bd` | `HTMLInputElement` | type=range, min=15, max=60 |

Native keyboard behavior applies; summary is separate from status, not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. These are review criteria, not formal full compliance.

[Markup](index.html) · [Styles](schedule-conflicts.css) · [Testing](TESTING.md)
