# Pattern Complete: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Initial choose circle second button gives Correct. Choose diamond first gives Try again. Next selects sequence2 and resets result, then sequence3 then wraps1.

## Exact native interaction walkthrough

1. Click `#choices button:nth-child(2)`. Expect `#result` text = `Correct`; `#sequence span:last-child` text = `?`.
2. Click `#choices button:first-child`. Expect `#result` text = `Try again`.
3. Click `#next`. Expect `#summary` text = `SEQUENCE 2`; `#result` text = `Choose shape`.
4. Click `#next`. Expect `#summary` text = `SEQUENCE 3`.
5. Click `#next`. Expect `#summary` text = `SEQUENCE 1`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Correct answer does not fill missing slot; later answer can replace result. Next wraps after third and clears previous verdict. No randomized sequence or score.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
