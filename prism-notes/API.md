# Prism Notes: native DOM boundary

Actual selectors, native handlers and observed values define existing source interface, not runtime class or SDK.

Add trims title/body, both required; selected category stored, duplicates allowed, fields retained. Remove splices chosen index. Export enabled nonempty, explicit local text handler exists but fixture never activates. Benign invented paper notes, no scientific procedures, records or messages.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=45 |
| `#category` | `HTMLSelectElement` |  |
| `#body` | `HTMLTextAreaElement` | maxlength=200 |
| `#add` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |
| `#notes` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#notes` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace generated children, re-query after actions. Property assignment alone does not dispatch native handler. Keep compatible unique IDs in isolated documents.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](prism-notes.js)
