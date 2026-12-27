# Club Notices: native DOM API

[Source](index.html) · [Runtime](club-notices.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#query` | input; type=search | input: lowercased title substring |
| `#day` | select; no declared attributes | input: filter exact day |

- `#day`: All (`All`), Monday (`Monday`), Tuesday (`Tuesday`), Friday (`Friday`)

Declared output nodes:

- `#summary` (span)
- `#notices` (div)
- `#status` (p) role=status

Five fixed fictional activity titles/day categories. Lowercase literal substring only in title intersects exact selected day or All. Results preserve original order, summary counts visible. No communication or events.

Query not trimmed, does not search day text, no edit/notices posting. Native options exact English names. No actual club data or attendance.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
