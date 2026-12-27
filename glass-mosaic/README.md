# Glass Mosaic

![Existing authorized source illustration](assets/glass-mosaic.webp)

Paint decorative glass panes with optional vertical symmetry, count the painted panes and undo.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Sixteen mock panes start cream. Every click snapshots and paints selected pane; mirror reflects vertical counterpart for future clicks only. Same-value paints still add history. Clear snapshots then resets cream; Undo restores including Clear. No physical glass production or engineering.

4×4 decorative pane buttons.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](glass-mosaic.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#color` | `HTMLSelectElement` |  |
| `#mirror` | `HTMLInputElement` | type=checkbox |
| `#glass` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#glass` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/wistoria-glass-mosaic@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Benign fictional paper, study and decorative geometry only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/wistoria-fan-ui/releases/download/glass-mosaic-v0.1.0/brajesh31-dev-wistoria-glass-mosaic-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
