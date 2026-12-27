# Satchel Check: actual DOM state and data contract

[Implementation](../satchel-check.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#item` | select; no declared attributes | read selected toy item on Pack |
| `#pack` | button; no declared attributes | click: append if within10 |
| `#reset` | button; no declared attributes | click: empty list |

- `#item`: Books · 3 (`3`), Notebook · 2 (`2`), Pencils · 1 (`1`)

## Declared outputs

- `#summary` (span)
- `#satchel` (div)
- `#meter` (progress)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Local list of fictional items with points from native selection. Each Pack appends an item, duplicates allowed, but sum cannot exceed10. Removing by array index updates meter and text. Unpack all empties list, selection unchanged; status persists until reload. This is paper puzzle capacity, not actual luggage packing, weight or travel advice.

## Edge behavior

Earlier capacity status persists after later success or reset; compare numeric summary to current list. Selection alone does not append. No actual weight or limit advice.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
