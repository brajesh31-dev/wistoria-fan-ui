# Study Progress: actual DOM state and data contract

[Implementation](../study-progress.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#research` | input; type=range; min=0; max=10; value=5 | input: fictional Research count |
| `#geometry` | input; type=range; min=0; max=20; value=10 | input: fictional Geometry count |
| `#journal` | input; type=range; min=0; max=5; value=2 | input: fictional Journal count |

No native select options.

## Declared outputs

- `#summary` (span)
- `#progress` (div)
- `#overall` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Three native range counts with fixed maxima10,20,5. Each rendered card contains label/current/max and native progress. Summary sums pages and overall rounds 100*sum/35 to nearest integer, not mean of independent percentages. Fictional paper progress only, no real student assessment.

## Edge behavior

Rounded overall weighted by page count (fixed denominator35), not equal weight per subject. Native range constrains input; no backend or persistence. No actual learning records.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
