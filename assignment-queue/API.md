# Assignment Queue: native DOM boundary

Actual selectors, native handlers and observed values define existing source interface, not runtime class or SDK.

Initial mock days3/1, sort numeric day ascending with stable ties in current array order. Add trims task and selected day; duplicates allowed. Process removes earliest object to history; Undo appends latest processed to array, can change ties. No real scheduling or assignments.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#task` | `HTMLInputElement` | maxlength=45 |
| `#day` | `HTMLInputElement` | type=range, min=1, max=7 |
| `#add` | `HTMLButtonElement` |  |
| `#process` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#queue` | `HTMLDivElement` |  |
| `#last` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace generated children, re-query after actions. Property assignment alone does not dispatch native handler. Keep compatible unique IDs in isolated documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](assignment-queue.js)
