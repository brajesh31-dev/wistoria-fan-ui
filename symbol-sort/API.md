# Symbol Sort: native DOM API

[Source](index.html) · [Runtime](symbol-sort.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#token` | select; no declared attributes | read selected glyph on slot activation |
| `#undo` | button; no declared attributes | click: restore last snapshot |
| `#reset` | button; no declared attributes | click: clear board/history |

- `#token`: ◆ (`◆`), ○ (`○`), ▲ (`▲`)

Declared output nodes:

- `#summary` (span)
- `#target` (div)
- `#board` (div)
- `#status` (p) role=status

Six local slots start blank, fixed target glyph sequence repeated diamond/circle/triangle. Click saves snapshot and writes selected glyph, replacing prior slot; correction count only exact position matches. Undo restores previous board not selector. Clear blanks all and drops history.

Same-value repaint still pushes history. Selector changes alone not update board. Undo snapshot only, clear resets history, no auto advance or real sorting record.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
