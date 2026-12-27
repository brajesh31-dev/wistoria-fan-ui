# Accessibility: Polygon Folio

Native range labels and vertex count independently readable.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#sides` | `HTMLInputElement` | type=range, min=3, max=16 |
| `#radius` | `HTMLInputElement` | type=range, min=40, max=110 |
| `#rotate` | `HTMLInputElement` | type=range, min=0, max=180 |

Native keyboard behavior applies; summary is separate from status, not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. These are review criteria, not formal full compliance.

[Markup](index.html) · [Styles](polygon-folio.css) · [Testing](TESTING.md)
