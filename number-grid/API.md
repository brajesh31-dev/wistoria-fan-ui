# Number Grid: native DOM API

[Source](index.html) · [Runtime](number-grid.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#reset` | button; no declared attributes | click: restore fixed initial puzzle |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#tiles` (div)
- `#moves` (p)
- `#status` (p) role=status

Fixed 3×3 sliding paper puzzle 1…7,empty,8. Only nonempty tile adjacent orthogonally to empty is enabled. Click swaps it with blank and increments moves. Summary SOLVED exact ordered configuration; remains editable. Reset fixed board and counter.

No independent callback guard beyond disabled markup; do not bypass native constraints. Solved remains editable; reset deterministic no shuffle or undo.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
