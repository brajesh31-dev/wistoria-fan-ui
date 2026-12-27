# Symbol Sort: actual DOM state and data contract

[Implementation](../symbol-sort.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#token` | select; no declared attributes | read selected glyph on slot activation |
| `#undo` | button; no declared attributes | click: restore last snapshot |
| `#reset` | button; no declared attributes | click: clear board/history |

- `#token`: ◆ (`◆`), ○ (`○`), ▲ (`▲`)

## Declared outputs

- `#summary` (span)
- `#target` (div)
- `#board` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Six local slots start blank, fixed target glyph sequence repeated diamond/circle/triangle. Click saves snapshot and writes selected glyph, replacing prior slot; correction count only exact position matches. Undo restores previous board not selector. Clear blanks all and drops history.

## Edge behavior

Same-value repaint still pushes history. Selector changes alone not update board. Undo snapshot only, clear resets history, no auto advance or real sorting record.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
