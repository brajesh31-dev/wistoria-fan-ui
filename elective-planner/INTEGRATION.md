# Integrating Elective Planner

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/wistoria-elective-planner@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract; load [CSS](elective-planner.css) and deferred [classic script](elective-planner.js) once after nodes exist. Use isolated document or iframe rather than duplicate same-page IDs. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#electives` | `HTMLDivElement` |  |
| `#clear` | `HTMLButtonElement` |  |

Five fixed invented electives with mock credits, cap6. Click selected toggles off; click unselected accepts only if fits, otherwise error and no state change. Clear empties selection; previous status may remain. No actual admissions, student records or finances.

Host persistence and real external services are outside source. [API](API.md) · [Data contract](DATA-CONTRACT.md)
