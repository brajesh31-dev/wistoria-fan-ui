# Bell Schedule: native DOM API

[Source](index.html) · [Runtime](bell-schedule.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#start` | input; type=time; value=08:30 | input: parse fictional start time |
| `#lesson` | input; type=range; min=20; max=90; value=45 | input: lesson toy length |
| `#break` | input; type=range; min=0; max=30; value=10 | input: inter-start gap |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#bells` (div)
- `#status` (p) role=status

Pure toy minute arithmetic starts with native time h:m, four intervals of lesson length with breaks between starts. Formats time modulo24 and appends next day at absolute minutes>=1440. Invalid empty start clears rows but leaves previous summary. No bell audio, actual schedule, event, booking or clock.

Lesson20–90 and gap0–30 in mock minutes. Formula start+i*(lesson+break); no break after lesson in each row. Invalid input removes rows without clearing summary. Next-day label is arithmetic only, no actual date/timezone or calendar.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
