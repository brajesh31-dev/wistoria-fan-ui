# Star Pattern: native DOM boundary

Actual selectors, native handlers and observed values define existing source interface, not runtime class or SDK.

Native ring and point counts redraw nested star polygons; Alternate checkbox changes fill parity only, summary counts rings. No actual celestial data, navigation or manufacturing.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#rings` | `HTMLInputElement` | type=range, min=1, max=5 |
| `#points` | `HTMLInputElement` | type=range, min=4, max=12 |
| `#alternate` | `HTMLInputElement` | type=checkbox |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#pattern` | `SVGSVGElement` | aria-label=Decorative star pattern |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace generated children, re-query after actions. Property assignment alone does not dispatch native handler. Keep compatible unique IDs in isolated documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](star-pattern.js)
