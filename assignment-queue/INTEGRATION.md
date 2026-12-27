# Integrating Assignment Queue

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/wistoria-assignment-queue@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract; load [CSS](assignment-queue.css) and deferred [classic script](assignment-queue.js) once after nodes exist. Use isolated document or iframe rather than duplicate same-page IDs. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#task` | `HTMLInputElement` | maxlength=45 |
| `#day` | `HTMLInputElement` | type=range, min=1, max=7 |
| `#add` | `HTMLButtonElement` |  |
| `#process` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Initial mock days3/1, sort numeric day ascending with stable ties in current array order. Add trims task and selected day; duplicates allowed. Process removes earliest object to history; Undo appends latest processed to array, can change ties. No real scheduling or assignments.

Host persistence and real external services are outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
