# Campus Index: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default A1 Library. Choose Courtyard value4 →B2, Glass pavilion8→C3, return Library0→A1. No actual place lookup.

## Exact native interaction walkthrough

1. Select `#building` to `4`. Expect `#coordinate` text = `B2 · Courtyard`; `#campus span[data-active="true"]` text = `Courtyard`.
2. Select `#building` to `8`. Expect `#coordinate` text = `C3 · Glass pavilion`.
3. Select `#building` to `0`. Expect `#coordinate` text = `A1 · Library`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Only exact option values 0,2,4,6,8 supported. Nine static squares, no map data, path finding, directions, tracking or targeting. Summary remains unused.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
