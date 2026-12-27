# Club Notices: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Choose Friday:2. Search garden:1. Choose Monday while query persists:0. Clear query:2. No actual events or notices sent.

## Exact native interaction walkthrough

1. Select `#day` to `Friday`. Expect `#summary` text = `2 NOTICES`.
2. Fill `#query` to `garden`. Expect `#summary` text = `1 NOTICES`; `#notices .card` text = `Garden drawing · Friday`.
3. Select `#day` to `Monday`. Expect `#summary` text = `0 NOTICES`.
4. Fill `#query` to ``. Expect `#summary` text = `2 NOTICES`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Query not trimmed, does not search day text, no edit/notices posting. Native options exact English names. No actual club data or attendance.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
