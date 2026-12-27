# Campus Index: native DOM API

[Source](index.html) · [Runtime](campus-index.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#building` | select; no declared attributes | change: redraw fixed grid for symbolic cell |

- `#building`: Library (`0`), Lecture hall (`2`), Courtyard (`4`), Study room (`6`), Glass pavilion (`8`)

Declared output nodes:

- `#summary` (span)
- `#campus` (div)
- `#coordinate` (p)
- `#status` (p) role=status

Fixed three-by-three symbolic board with five named decorative cells and four Path fillers. Selection numeric index selects exactly one span via data-active and displays row letter plus one-based column and fictional label. No geography, real campus or navigation.

Only exact option values 0,2,4,6,8 supported. Nine static squares, no map data, path finding, directions, tracking or targeting. Summary remains unused.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
