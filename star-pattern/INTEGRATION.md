# Integrating Star Pattern

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/wistoria-star-pattern@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract; load [CSS](star-pattern.css) and deferred [classic script](star-pattern.js) once after nodes exist. Use isolated document or iframe rather than duplicate same-page IDs. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#rings` | `HTMLInputElement` | type=range, min=1, max=5 |
| `#points` | `HTMLInputElement` | type=range, min=4, max=12 |
| `#alternate` | `HTMLInputElement` | type=checkbox |

Native ring and point counts redraw nested star polygons; Alternate checkbox changes fill parity only, summary counts rings. No actual celestial data, navigation or manufacturing.

Host persistence and real external services are outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
