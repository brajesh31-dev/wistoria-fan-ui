# Integrating Reference Shelf

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/wistoria-reference-shelf@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract; load [CSS](reference-shelf.css) and deferred [classic script](reference-shelf.js) once after nodes exist. Use isolated document or iframe rather than duplicate same-page IDs. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#sort` | `HTMLSelectElement` |  |
| `#reverse` | `HTMLInputElement` | type=checkbox |

Four fixed fictional tuples sorted by title locale or numeric mock height. Reverse checkbox reverses derived ordering, retains sort key; source tuples unchanged. No real catalog or physical measurements.

Host persistence and real external services are outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
