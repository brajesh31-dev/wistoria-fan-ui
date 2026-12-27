# Glass Mosaic: native DOM boundary

Actual selectors, native handlers and observed values define existing source interface, not runtime class or SDK.

Sixteen mock panes start cream. Every click snapshots and paints selected pane; mirror reflects vertical counterpart for future clicks only. Same-value paints still add history. Clear snapshots then resets cream; Undo restores including Clear. No physical glass production or engineering.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#color` | `HTMLSelectElement` |  |
| `#mirror` | `HTMLInputElement` | type=checkbox |
| `#glass` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#glass` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace generated children, re-query after actions. Property assignment alone does not dispatch native handler. Keep compatible unique IDs in isolated documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](glass-mosaic.js)
