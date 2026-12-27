# Glass Card Pairs: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Reveal card1 then6 to match one pair. Reveal card2 then3 mismatch: all disabled. Hide returns two matched cards disabled. Reset clears all. No actual memory assessment.

## Exact native interaction walkthrough

1. Click `#pairs button:first-child`. Expect `#hide` disabled = `False`.
2. Click `#pairs button:nth-child(6)`. Expect `#summary` text = `1/4 MATCHED`.
3. Click `#pairs button:nth-child(2)`. Expect `#hide` disabled = `False`.
4. Click `#pairs button:nth-child(3)`. Expect `#pairs button:disabled` count = `8`.
5. Click `#hide`. Expect `#pairs button:disabled` count = `2`; `#summary` text = `1/4 MATCHED`.
6. Click `#reset`. Expect `#summary` text = `0/4 MATCHED`; `#hide` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

No shuffle, timer or score history. Hide clears only shown, matched stay visible and disabled; reset clears both. This is toy pattern matching only.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
