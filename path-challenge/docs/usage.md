# Path Challenge: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

At fresh start, Up ignored. Right one accepted. Down from there blocked, count unchanged. Reset returns zero. This is toy paper puzzle only.

## Exact native interaction walkthrough

1. Click `#up`. Expect `#steps` text = `0 steps`.
2. Click `#right`. Expect `#steps` text = `1 steps`.
3. Click `#down`. Expect `#steps` text = `1 steps`.
4. Click `#reset`. Expect `#steps` text = `0 steps`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Blocked/out-of-bounds attempts count zero. Goal not terminal; reset zeros location and accepted count. No pathfinding, real directions or location tracking.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
