# Elective Planner: native DOM boundary

Actual selectors, native handlers and observed values define existing source interface, not runtime class or SDK.

Five fixed invented electives with mock credits, cap6. Click selected toggles off; click unselected accepts only if fits, otherwise error and no state change. Clear empties selection; previous status may remain. No actual admissions, student records or finances.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#electives` | `HTMLDivElement` |  |
| `#clear` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#electives` | `HTMLDivElement` |  |
| `#remaining` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw can replace generated children, re-query after actions. Property assignment alone does not dispatch native handler. Keep compatible unique IDs in isolated documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](elective-planner.js)
