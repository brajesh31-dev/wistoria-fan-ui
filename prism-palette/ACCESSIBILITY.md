# Accessibility: Prism Palette

Native ranges and text hue/saturation, not all face lightness encoded in summary.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#hue` | `HTMLInputElement` | type=range, min=0, max=360 |
| `#sat` | `HTMLInputElement` | type=range, min=0, max=100 |

Native keyboard behavior applies; summary is separate from status, not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. These are review criteria, not formal full compliance.

[Markup](index.html) · [Styles](prism-palette.css) · [Testing](TESTING.md)
