# Number Grid: actual DOM state and data contract

[Implementation](../number-grid.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#reset` | button; no declared attributes | click: restore fixed initial puzzle |

No native select options.

## Declared outputs

- `#summary` (span)
- `#tiles` (div)
- `#moves` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Fixed 3×3 sliding paper puzzle 1…7,empty,8. Only nonempty tile adjacent orthogonally to empty is enabled. Click swaps it with blank and increments moves. Summary SOLVED exact ordered configuration; remains editable. Reset fixed board and counter.

## Edge behavior

No independent callback guard beyond disabled markup; do not bypass native constraints. Solved remains editable; reset deterministic no shuffle or undo.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
