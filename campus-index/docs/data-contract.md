# Campus Index: actual DOM state and data contract

[Implementation](../campus-index.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#building` | select; no declared attributes | change: redraw fixed grid for symbolic cell |

- `#building`: Library (`0`), Lecture hall (`2`), Courtyard (`4`), Study room (`6`), Glass pavilion (`8`)

## Declared outputs

- `#summary` (span)
- `#campus` (div)
- `#coordinate` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Fixed three-by-three symbolic board with five named decorative cells and four Path fillers. Selection numeric index selects exactly one span via data-active and displays row letter plus one-based column and fictional label. No geography, real campus or navigation.

## Edge behavior

Only exact option values 0,2,4,6,8 supported. Nine static squares, no map data, path finding, directions, tracking or targeting. Summary remains unused.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
