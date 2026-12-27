# Schedule Conflicts: native DOM boundary

Actual selectors, native handlers and observed values define existing source interface, not runtime class or SDK.

Four native ranges define two toy time windows on fixed 180-minute track; overlap is nonnegative intersection, touching endpoints zero. No actual schedule, booking, calendar or communication.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLInputElement` | type=range, min=0, max=120 |
| `#ad` | `HTMLInputElement` | type=range, min=15, max=60 |
| `#b` | `HTMLInputElement` | type=range, min=0, max=120 |
| `#bd` | `HTMLInputElement` | type=range, min=15, max=60 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#timeline` | `HTMLDivElement` |  |
| `#result` | `HTMLParagraphElement` |  |

Redraw can replace generated children, re-query after actions. Property assignment alone does not dispatch native handler. Keep compatible unique IDs in isolated documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](schedule-conflicts.js)
