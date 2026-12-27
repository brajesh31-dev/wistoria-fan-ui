# Study Progress: native DOM API

[Source](index.html) · [Runtime](study-progress.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#research` | input; type=range; min=0; max=10; value=5 | input: fictional Research count |
| `#geometry` | input; type=range; min=0; max=20; value=10 | input: fictional Geometry count |
| `#journal` | input; type=range; min=0; max=5; value=2 | input: fictional Journal count |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#progress` (div)
- `#overall` (p)
- `#status` (p) role=status

Three native range counts with fixed maxima10,20,5. Each rendered card contains label/current/max and native progress. Summary sums pages and overall rounds 100*sum/35 to nearest integer, not mean of independent percentages. Fictional paper progress only, no real student assessment.

Rounded overall weighted by page count (fixed denominator35), not equal weight per subject. Native range constrains input; no backend or persistence. No actual learning records.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
