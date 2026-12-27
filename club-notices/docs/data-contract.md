# Club Notices: actual DOM state and data contract

[Implementation](../club-notices.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#query` | input; type=search | input: lowercased title substring |
| `#day` | select; no declared attributes | input: filter exact day |

- `#day`: All (`All`), Monday (`Monday`), Tuesday (`Tuesday`), Friday (`Friday`)

## Declared outputs

- `#summary` (span)
- `#notices` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Five fixed fictional activity titles/day categories. Lowercase literal substring only in title intersects exact selected day or All. Results preserve original order, summary counts visible. No communication or events.

## Edge behavior

Query not trimmed, does not search day text, no edit/notices posting. Native options exact English names. No actual club data or attendance.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
