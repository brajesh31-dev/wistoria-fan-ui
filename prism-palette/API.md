# Prism Palette: native DOM boundary

Actual selectors, native handlers and observed values define existing source interface, not runtime class or SDK.

Native hue/saturation set HSL colors of three fixed ornamental polygon faces with constant different lightness. Hue360 visual wrap, saturation zero gray. Decorative art only, no optical engineering, materials, physical instrumentation or targeting.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#hue` | `HTMLInputElement` | type=range, min=0, max=360 |
| `#sat` | `HTMLInputElement` | type=range, min=0, max=100 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#prism` | `SVGSVGElement` | aria-label=Decorative prism |
| `#color` | `HTMLParagraphElement` |  |

Redraw can replace generated children, re-query after actions. Property assignment alone does not dispatch native handler. Keep compatible unique IDs in isolated documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](prism-palette.js)
