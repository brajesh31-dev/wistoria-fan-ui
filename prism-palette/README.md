# Prism Palette

![Existing authorized source illustration](assets/prism-palette.webp)

Adjust hue and saturation of a decorative digital prism and view its computed HSL swatch.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native hue/saturation set HSL colors of three fixed ornamental polygon faces with constant different lightness. Hue360 visual wrap, saturation zero gray. Decorative art only, no optical engineering, materials, physical instrumentation or targeting.

Fixed abstract polygon faces and HSL text.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](prism-palette.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#hue` | `HTMLInputElement` | type=range, min=0, max=360 |
| `#sat` | `HTMLInputElement` | type=range, min=0, max=100 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#prism` | `SVGSVGElement` | aria-label=Decorative prism |
| `#color` | `HTMLParagraphElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/wistoria-prism-palette@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Benign fictional paper, study and decorative geometry only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/wistoria-fan-ui/releases/download/prism-palette-v0.1.0/brajesh31-dev-wistoria-prism-palette-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
