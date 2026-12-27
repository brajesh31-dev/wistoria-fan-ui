# Path Challenge: actual DOM state and data contract

[Implementation](../path-challenge.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#up` | button; no declared attributes | click: attempt local puzzle move up |
| `#down` | button; no declared attributes | click: attempt local puzzle move down |
| `#left` | button; no declared attributes | click: attempt local puzzle move left |
| `#right` | button; no declared attributes | click: attempt local puzzle move right |
| `#reset` | button; no declared attributes | click: reset toy position/count |

No native select options.

## Declared outputs

- `#summary` (span)
- `#maze` (div)
- `#steps` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Fixed 4×4 local paper puzzle, blocked squares at indices5,6,10; accepted cardinal button moves change local symbolic index and increment steps. Out-of-bounds or blocked moves ignored. ARRIVED iff current toy cell15, can move afterwards. No real routing, navigation, geographic data or targeting.

## Edge behavior

Blocked/out-of-bounds attempts count zero. Goal not terminal; reset zeros location and accepted count. No pathfinding, real directions or location tracking.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
