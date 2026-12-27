# Integrating Prism Notes

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/wistoria-prism-notes@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract; load [CSS](prism-notes.css) and deferred [classic script](prism-notes.js) once after nodes exist. Use isolated document or iframe rather than duplicate same-page IDs. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=45 |
| `#category` | `HTMLSelectElement` |  |
| `#body` | `HTMLTextAreaElement` | maxlength=200 |
| `#add` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |
| `#notes` | `HTMLDivElement` |  |

Add trims title/body, both required; selected category stored, duplicates allowed, fields retained. Remove splices chosen index. Export enabled nonempty, explicit local text handler exists but fixture never activates. Benign invented paper notes, no scientific procedures, records or messages.

Host persistence and real external services are outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
