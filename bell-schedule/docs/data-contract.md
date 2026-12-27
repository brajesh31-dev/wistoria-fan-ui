# Bell Schedule: actual DOM state and data contract

[Implementation](../bell-schedule.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#start` | input; type=time; value=08:30 | input: parse fictional start time |
| `#lesson` | input; type=range; min=20; max=90; value=45 | input: lesson toy length |
| `#break` | input; type=range; min=0; max=30; value=10 | input: inter-start gap |

No native select options.

## Declared outputs

- `#summary` (span)
- `#bells` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Pure toy minute arithmetic starts with native time h:m, four intervals of lesson length with breaks between starts. Formats time modulo24 and appends next day at absolute minutes>=1440. Invalid empty start clears rows but leaves previous summary. No bell audio, actual schedule, event, booking or clock.

## Edge behavior

Lesson20–90 and gap0–30 in mock minutes. Formula start+i*(lesson+break); no break after lesson in each row. Invalid input removes rows without clearing summary. Next-day label is arithmetic only, no actual date/timezone or calendar.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
