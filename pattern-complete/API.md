# Pattern Complete: native DOM API

[Source](index.html) · [Runtime](pattern-complete.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#next` | button; no declared attributes | click: cycle fixed puzzle and reset feedback |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#sequence` (div)
- `#result` (p)
- `#choices` (div)
- `#status` (p) role=status

Three fixed six-symbol puzzles display first five and question mark. Four answer buttons compare chosen glyph with omitted last; result Correct or Try again. Does not replace question mark or lock board. Next cycles modulo3, resets result to Choose shape. No actual evaluation record.

Correct answer does not fill missing slot; later answer can replace result. Next wraps after third and clears previous verdict. No randomized sequence or score.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
