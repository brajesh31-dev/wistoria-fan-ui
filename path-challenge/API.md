# Path Challenge: native DOM API

[Source](index.html) · [Runtime](path-challenge.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#up` | button; no declared attributes | click: attempt local puzzle move up |
| `#down` | button; no declared attributes | click: attempt local puzzle move down |
| `#left` | button; no declared attributes | click: attempt local puzzle move left |
| `#right` | button; no declared attributes | click: attempt local puzzle move right |
| `#reset` | button; no declared attributes | click: reset toy position/count |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#maze` (div)
- `#steps` (p)
- `#status` (p) role=status

Fixed 4×4 local paper puzzle, blocked squares at indices5,6,10; accepted cardinal button moves change local symbolic index and increment steps. Out-of-bounds or blocked moves ignored. ARRIVED iff current toy cell15, can move afterwards. No real routing, navigation, geographic data or targeting.

Blocked/out-of-bounds attempts count zero. Goal not terminal; reset zeros location and accepted count. No pathfinding, real directions or location tracking.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
