# Bell Schedule: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default first card 08:30–09:15. Set fictional start23:50, first ends00:35 next day; clear start removes all four rows yet summary remains4 LESSONS; restore08:30. No real scheduling.

## Exact native interaction walkthrough

1. Fill `#start` to `23:50`. Expect `#bells .card:first-child` text = `Class 1 · 23:50–00:35 next day`.
2. Fill `#start` to ``. Expect `#bells .card` count = `0`; `#summary` text = `4 LESSONS`.
3. Fill `#start` to `08:30`. Expect `#bells .card` count = `4`; `#bells .card:first-child` text = `Class 1 · 08:30–09:15`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Lesson20–90 and gap0–30 in mock minutes. Formula start+i*(lesson+break); no break after lesson in each row. Invalid input removes rows without clearing summary. Next-day label is arithmetic only, no actual date/timezone or calendar.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
