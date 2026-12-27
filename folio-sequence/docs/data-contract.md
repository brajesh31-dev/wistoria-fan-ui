# Folio Sequence: actual DOM state and data contract

[Implementation](../folio-sequence.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#check` | button; no declared attributes | click: compare exact order |
| `#reset` | button; no declared attributes | click: reset fixed array and summary |

No native select options.

## Declared outputs

- `#summary` (span)
- `#sequence` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four fixed local labels initial Sketch,Research,Bind,Review. Up/Down exchange neighboring entries; edge buttons disabled. Check compares exact order Research,Sketch,Review,Bind. Later swaps redraw but do not clear previous verdict. Reset fixed order and blank summary.

## Edge behavior

Stale verdict not automatically refreshed by swaps. Native disabled guards must not be bypassed. Reset restores fixed sample. No actual publication, binding, scheduling or records.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
