# Integrating Prism Palette

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/wistoria-prism-palette@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract; load [CSS](prism-palette.css) and deferred [classic script](prism-palette.js) once after nodes exist. Use isolated document or iframe rather than duplicate same-page IDs. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#hue` | `HTMLInputElement` | type=range, min=0, max=360 |
| `#sat` | `HTMLInputElement` | type=range, min=0, max=100 |

Native hue/saturation set HSL colors of three fixed ornamental polygon faces with constant different lightness. Hue360 visual wrap, saturation zero gray. Decorative art only, no optical engineering, materials, physical instrumentation or targeting.

Host persistence and real external services are outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
