# Glass Card Pairs: actual DOM state and data contract

[Implementation](../glass-card-pairs.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#hide` | button; no declared attributes | click: clear unmatched reveals |
| `#reset` | button; no declared attributes | click: reset fixed deck |

No native select options.

## Declared outputs

- `#summary` (span)
- `#pairs` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Eight fixed decorative symbols. First reveal disables its card; matching two moves indices into done, mismatch disables all buttons until Hide unmatched. Hide also available after one reveal. Reset clears shown and done with fixed deck.

## Edge behavior

No shuffle, timer or score history. Hide clears only shown, matched stay visible and disabled; reset clears both. This is toy pattern matching only.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
