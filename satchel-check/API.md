# Satchel Check: native DOM API

[Source](index.html) · [Runtime](satchel-check.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#item` | select; no declared attributes | read selected toy item on Pack |
| `#pack` | button; no declared attributes | click: append if within10 |
| `#reset` | button; no declared attributes | click: empty list |

- `#item`: Books · 3 (`3`), Notebook · 2 (`2`), Pencils · 1 (`1`)

Declared output nodes:

- `#summary` (span)
- `#satchel` (div)
- `#meter` (progress)
- `#status` (p) role=status

Local list of fictional items with points from native selection. Each Pack appends an item, duplicates allowed, but sum cannot exceed10. Removing by array index updates meter and text. Unpack all empties list, selection unchanged; status persists until reload. This is paper puzzle capacity, not actual luggage packing, weight or travel advice.

Earlier capacity status persists after later success or reset; compare numeric summary to current list. Selection alone does not append. No actual weight or limit advice.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
