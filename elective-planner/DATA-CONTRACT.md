# Data contract: Elective Planner

Five fixed invented electives with mock credits, cap6. Click selected toggles off; click unselected accepts only if fits, otherwise error and no state change. Clear empties selection; previous status may remain. No actual admissions, student records or finances.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#electives` | `HTMLDivElement` |  |
| `#remaining` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

State ephemeral source closure/input/DOM only. No real records, external accounts, financial, medical or scheduling service. Shared helper presence not proof of wired export; explicit Download local only. Reload resets. [Exact contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
