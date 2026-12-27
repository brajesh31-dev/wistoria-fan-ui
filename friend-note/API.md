# Friend Note: native DOM API

[Source](index.html) · [Runtime](friend-note.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#recipient` | input; maxlength=35 | input: update literal recipient |
| `#message` | textarea; maxlength=200 | input: mirror raw body |
| `#sender` | input; maxlength=35 | input: update literal sender |
| `#save` | button; no declared attributes | click: existing local Blob export; not executed |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#to` (h2)
- `#text` (p)
- `#from` (p)
- `#status` (p) role=status

Local fictional text preview copies exact recipient, message, sender through textContent with Dear and From prefixes. Existing Export button constructs three newline-separated lines of text/plain local Blob; no actual transmission. Existing host defaults are named fictional labels, not required by generic runtime; new examples use only neutral inputs. Never click export in fixture.

No trim or required field checks, even blank names produce prefixes. No actual email, messaging, account, data upload or file download executed. Native markup is excluded from strict candidate.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
