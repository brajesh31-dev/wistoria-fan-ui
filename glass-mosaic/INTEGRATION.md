# Integrating Glass Mosaic

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/wistoria-glass-mosaic@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract; load [CSS](glass-mosaic.css) and deferred [classic script](glass-mosaic.js) once after nodes exist. Use isolated document or iframe rather than duplicate same-page IDs. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#color` | `HTMLSelectElement` |  |
| `#mirror` | `HTMLInputElement` | type=checkbox |
| `#glass` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |

Sixteen mock panes start cream. Every click snapshots and paints selected pane; mirror reflects vertical counterpart for future clicks only. Same-value paints still add history. Clear snapshots then resets cream; Undo restores including Clear. No physical glass production or engineering.

Host persistence and real external services are outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
