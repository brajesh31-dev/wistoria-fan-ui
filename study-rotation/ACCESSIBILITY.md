# Accessibility: Study Rotation

Generated Record/Unrecord buttons expose pressed state and regain focus on toggle. Text count spans all 16 cells; neutral positional selectors avoid fixed names.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#profiles` | `HTMLDivElement` |  |
| `#rotate` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Native keyboard behavior applies; summary is separate from status, not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. These are review criteria, not formal full compliance.

[Markup](index.html) · [Styles](study-rotation.css) · [Testing](TESTING.md)
