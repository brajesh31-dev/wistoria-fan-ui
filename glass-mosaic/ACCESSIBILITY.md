# Accessibility: Glass Mosaic

Generated Pane labels only index, not filled/color, redraw no focus restoration. Count and Undo state text/native.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#color` | `HTMLSelectElement` |  |
| `#mirror` | `HTMLInputElement` | type=checkbox |
| `#glass` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |

Native keyboard behavior applies; summary is separate from status, not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. These are review criteria, not formal full compliance.

[Markup](index.html) · [Styles](glass-mosaic.css) · [Testing](TESTING.md)
