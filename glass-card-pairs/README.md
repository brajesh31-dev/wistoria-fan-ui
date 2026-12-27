# Glass Card Pairs

![Original fan-inspired decorative folio illustration](assets/glass-card-pairs.webp)

Reveal two decorative glass motif cards to find matching pairs and hide unmatched cards.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Eight fixed decorative symbols. First reveal disables its card; matching two moves indices into done, mismatch disables all buttons until Hide unmatched. Hide also available after one reveal. Reset clears shown and done with fixed deck.

## Worked interaction

Reveal card1 then6 to match one pair. Reveal card2 then3 mismatch: all disabled. Hide returns two matched cards disabled. Reset clears all. No actual memory assessment.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](glass-card-pairs.js), [stylesheet](glass-card-pairs.css) and its source illustration path. This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/wistoria-glass-card-pairs@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/wistoria-fan-ui/releases/download/glass-card-pairs-v0.1.0/brajesh31-dev-wistoria-glass-card-pairs-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
