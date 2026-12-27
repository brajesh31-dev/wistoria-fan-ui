# Angle Study

![Existing authorized source illustration](assets/angle-study.webp)

Compare two decorative rays and calculate their smaller angular separation; visualize both rays.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Two native sliders display abstract rays and shorter angular difference. Equal endpoint values yield zero. Toy geometry only, not real navigation, targeting, orientation measurement, weapon or engineering.

Decorative circle and abstract rays.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](angle-study.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLInputElement` | type=range, min=0, max=360 |
| `#b` | `HTMLInputElement` | type=range, min=0, max=360 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#angles` | `SVGSVGElement` | aria-label=Decorative angular diagram |
| `#difference` | `HTMLParagraphElement` |  |

## Distribution and rights

Proposed strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; actual publication pending and public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/wistoria-angle-study@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or artwork. [LICENSE](LICENSE) · [repository README](../README.md). Benign fictional paper, study and decorative geometry only.
