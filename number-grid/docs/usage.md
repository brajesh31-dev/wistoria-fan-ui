# Number Grid: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Click final tile8: SOLVED one move. Click tile at position8: IN PROGRESS two moves. Reset returns initial and0. No actual scoring.

## Exact native interaction walkthrough

1. Click `#tiles button:last-child`. Expect `#summary` text = `SOLVED`; `#moves` text = `1 moves`.
2. Click `#tiles button:nth-child(8)`. Expect `#summary` text = `IN PROGRESS`; `#moves` text = `2 moves`.
3. Click `#reset`. Expect `#summary` text = `IN PROGRESS`; `#moves` text = `0 moves`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

No independent callback guard beyond disabled markup; do not bypass native constraints. Solved remains editable; reset deterministic no shuffle or undo.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
