# Star Pattern

![Existing authorized source illustration](assets/star-pattern.webp)

Create a decorative concentric star pattern with adjustable rings and alternating colors.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native ring and point counts redraw nested star polygons; Alternate checkbox changes fill parity only, summary counts rings. No actual celestial data, navigation or manufacturing.

Nested decorative SVG stars.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](star-pattern.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#rings` | `HTMLInputElement` | type=range, min=1, max=5 |
| `#points` | `HTMLInputElement` | type=range, min=4, max=12 |
| `#alternate` | `HTMLInputElement` | type=checkbox |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#pattern` | `SVGSVGElement` | aria-label=Decorative star pattern |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/wistoria-star-pattern@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Benign fictional paper, study and decorative geometry only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/wistoria-fan-ui/releases/download/star-pattern-v0.1.0/brajesh31-dev-wistoria-star-pattern-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
