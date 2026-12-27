# Symbol Sort: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Click first default diamond →1 correct. Choose circle, repaint first →0. Undo restores diamond and1 while selector stays circle. Clear →0 with Undo disabled.

## Exact native interaction walkthrough

1. Click `#board button:first-child`. Expect `#summary` text = `1/6 CORRECT`.
2. Select `#token` to `○`. Expect `#summary` text = `1/6 CORRECT`.
3. Click `#board button:first-child`. Expect `#summary` text = `0/6 CORRECT`.
4. Click `#undo`. Expect `#summary` text = `1/6 CORRECT`; `#token` value = `○`.
5. Click `#reset`. Expect `#summary` text = `0/6 CORRECT`; `#undo` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Same-value repaint still pushes history. Selector changes alone not update board. Undo snapshot only, clear resets history, no auto advance or real sorting record.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
