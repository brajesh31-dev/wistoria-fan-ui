# Folio Sequence: native DOM API

[Source](index.html) · [Runtime](folio-sequence.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#check` | button; no declared attributes | click: compare exact order |
| `#reset` | button; no declared attributes | click: reset fixed array and summary |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#sequence` (div)
- `#status` (p) role=status

Four fixed local labels initial Sketch,Research,Bind,Review. Up/Down exchange neighboring entries; edge buttons disabled. Check compares exact order Research,Sketch,Review,Bind. Later swaps redraw but do not clear previous verdict. Reset fixed order and blank summary.

Stale verdict not automatically refreshed by swaps. Native disabled guards must not be bypassed. Reset restores fixed sample. No actual publication, binding, scheduling or records.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
