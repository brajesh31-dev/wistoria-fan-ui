# Satchel Check: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Pack three default 3-point items (9 packed), fourth rejected. Choose 1-point Pencils and fill10, remove first card to7, clear to0. No actual baggage record.

## Exact native interaction walkthrough

1. Click `#pack`. Expect `#summary` text = `3/10 PACKED`.
2. Click `#pack`. Expect `#summary` text = `6/10 PACKED`.
3. Click `#pack`. Expect `#summary` text = `9/10 PACKED`.
4. Click `#pack`. Expect `#status` text = `Capacity exceeded`; `#summary` text = `9/10 PACKED`.
5. Select `#item` to `1`. Expect `#summary` text = `9/10 PACKED`.
6. Click `#pack`. Expect `#summary` text = `10/10 PACKED`.
7. Click `#satchel .card:first-child button`. Expect `#summary` text = `7/10 PACKED`.
8. Click `#reset`. Expect `#summary` text = `0/10 PACKED`; `#item` value = `1`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Earlier capacity status persists after later success or reset; compare numeric summary to current list. Selection alone does not append. No actual weight or limit advice.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
