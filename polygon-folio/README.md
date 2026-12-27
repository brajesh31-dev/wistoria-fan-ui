# Polygon Folio

![Existing authorized source illustration](assets/polygon-folio.webp)

Draw a decorative regular polygon with adjustable number of vertices, rotation and radius.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native vertex count, radius and rotation redraw an abstract polygon, outline circle and vertex markers. Summary count not changed by radius/rotation. Educational decorative geometry only, no practical engineering/navigation.

Ornamental regular polygon graphic.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](polygon-folio.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#sides` | `HTMLInputElement` | type=range, min=3, max=16 |
| `#radius` | `HTMLInputElement` | type=range, min=40, max=110 |
| `#rotate` | `HTMLInputElement` | type=range, min=0, max=180 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#polygon` | `SVGSVGElement` | aria-label=Decorative regular polygon |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/wistoria-polygon-folio@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Benign fictional paper, study and decorative geometry only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/wistoria-fan-ui/releases/download/polygon-folio-v0.1.0/brajesh31-dev-wistoria-polygon-folio-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
