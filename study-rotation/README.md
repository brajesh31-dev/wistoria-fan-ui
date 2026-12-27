# Study Rotation

![Existing authorized source illustration](assets/study-rotation.webp)

Rotate four illustrated students through distinct peaceful study stations, record their completed lessons in a student-by-subject grid and undo each rotation or check-in.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Four fictional profiles rotate across four task labels; completion matrix indexed profile and task, not visible round. Record/Unrecord and Rotate snapshot matrix/offset; Undo restores last snapshot, Reset empties matrix/history and returns round1. Held source-only due fixed named runtime and CSS portrait WebP. No actual pupils, attendance or scheduling.

Four profile cards and completion matrix.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](study-rotation.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#profiles` | `HTMLDivElement` |  |
| `#rotate` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#profiles` | `HTMLDivElement` |  |
| `#matrix` | `HTMLDivElement` | aria-label=Completed lesson matrix |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution and rights

Held source-only: fixed named franchise runtime and CSS WebP sprite coupling. No new registry coordinate; source/gallery unchanged.

No new package command. Use authorized illustrated source.

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Benign fictional paper, study and decorative geometry only.
