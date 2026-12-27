# Angle Study: native DOM boundary

Actual selectors, native handlers and observed values define existing source interface, not runtime class or SDK.

Two native sliders display abstract rays and shorter angular difference. Equal endpoint values yield zero. Toy geometry only, not real navigation, targeting, orientation measurement, weapon or engineering.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLInputElement` | type=range, min=0, max=360 |
| `#b` | `HTMLInputElement` | type=range, min=0, max=360 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#angles` | `SVGSVGElement` | aria-label=Decorative angular diagram |
| `#difference` | `HTMLParagraphElement` |  |

Redraw can replace generated children, re-query after actions. Property assignment alone does not dispatch native handler. Keep compatible unique IDs in isolated documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](angle-study.js)
