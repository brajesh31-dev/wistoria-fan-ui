# Polygon Folio: native DOM boundary

Actual selectors, native handlers and observed values define existing source interface, not runtime class or SDK.

Native vertex count, radius and rotation redraw an abstract polygon, outline circle and vertex markers. Summary count not changed by radius/rotation. Educational decorative geometry only, no practical engineering/navigation.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#sides` | `HTMLInputElement` | type=range, min=3, max=16 |
| `#radius` | `HTMLInputElement` | type=range, min=40, max=110 |
| `#rotate` | `HTMLInputElement` | type=range, min=0, max=180 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#polygon` | `SVGSVGElement` | aria-label=Decorative regular polygon |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace generated children, re-query after actions. Property assignment alone does not dispatch native handler. Keep compatible unique IDs in isolated documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](polygon-folio.js)
