# Integrating Polygon Folio

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/wistoria-polygon-folio@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract; load [CSS](polygon-folio.css) and deferred [classic script](polygon-folio.js) once after nodes exist. Use isolated document or iframe rather than duplicate same-page IDs. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#sides` | `HTMLInputElement` | type=range, min=3, max=16 |
| `#radius` | `HTMLInputElement` | type=range, min=40, max=110 |
| `#rotate` | `HTMLInputElement` | type=range, min=0, max=180 |

Native vertex count, radius and rotation redraw an abstract polygon, outline circle and vertex markers. Summary count not changed by radius/rotation. Educational decorative geometry only, no practical engineering/navigation.

Host persistence and real external services are outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
