# Accessibility: Stationery Stock

Native labels, per-category and total missing text; invalid has no status, compare actual state.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#supply` | `HTMLSelectElement` |  |
| `#count` | `HTMLInputElement` | type=number, min=0, max=50 |
| `#set` | `HTMLButtonElement` |  |

Native keyboard behavior applies; summary is separate from status, not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. These are review criteria, not formal full compliance.

[Markup](index.html) · [Styles](stationery-stock.css) · [Testing](TESTING.md)
