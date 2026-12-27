# Friend Note: actual DOM state and data contract

[Implementation](../friend-note.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#recipient` | input; maxlength=35 | input: update literal recipient |
| `#message` | textarea; maxlength=200 | input: mirror raw body |
| `#sender` | input; maxlength=35 | input: update literal sender |
| `#save` | button; no declared attributes | click: existing local Blob export; not executed |

No native select options.

## Declared outputs

- `#summary` (span)
- `#to` (h2)
- `#text` (p)
- `#from` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Local fictional text preview copies exact recipient, message, sender through textContent with Dear and From prefixes. Existing Export button constructs three newline-separated lines of text/plain local Blob; no actual transmission. Existing host defaults are named fictional labels, not required by generic runtime; new examples use only neutral inputs. Never click export in fixture.

## Edge behavior

No trim or required field checks, even blank names produce prefixes. No actual email, messaging, account, data upload or file download executed. Native markup is excluded from strict candidate.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
