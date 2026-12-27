# Pattern Complete: actual DOM state and data contract

[Implementation](../pattern-complete.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#next` | button; no declared attributes | click: cycle fixed puzzle and reset feedback |

No native select options.

## Declared outputs

- `#summary` (span)
- `#sequence` (div)
- `#result` (p)
- `#choices` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Three fixed six-symbol puzzles display first five and question mark. Four answer buttons compare chosen glyph with omitted last; result Correct or Try again. Does not replace question mark or lock board. Next cycles modulo3, resets result to Choose shape. No actual evaluation record.

## Edge behavior

Correct answer does not fill missing slot; later answer can replace result. Next wraps after third and clears previous verdict. No randomized sequence or score.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
