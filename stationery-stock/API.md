# Stationery Stock: native DOM boundary

Actual selectors, native handlers and observed values define existing source interface, not runtime class or SDK.

Fixed target Paper10/Pencils8/Folders6, initial7/4/6. Update selected count integer0–50; blank coerces zero, invalid silently ignored. Missing sums max(0,target-stock); surplus cannot offset another item. No real inventory, procurement or commerce.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#supply` | `HTMLSelectElement` |  |
| `#count` | `HTMLInputElement` | type=number, min=0, max=50 |
| `#set` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#stock` | `HTMLDivElement` |  |
| `#missing` | `HTMLParagraphElement` |  |

Redraw can replace generated children, re-query after actions. Property assignment alone does not dispatch native handler. Keep compatible unique IDs in isolated documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](stationery-stock.js)
