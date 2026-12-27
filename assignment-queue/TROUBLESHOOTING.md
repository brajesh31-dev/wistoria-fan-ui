# Troubleshooting Assignment Queue

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](assignment-queue.js) and actual load order. |
| Property edit has no effect | Dispatch wired native event instead of assignment alone. |
| Unexpected model | Initial mock days3/1, sort numeric day ascending with stable ties in current array order. Add trims task and selected day; duplicates allowed. Process removes earliest object to history; Undo appends latest processed to array, can change ties. No real scheduling or assignments. |
| Reload lost state | Expected ephemeral source. |
| Missing artwork | Existing authorized illustrated source distinct from strict package. |

Report commit, browser, viewport, native action and expected/observed text with invented values only. [Testing](TESTING.md)
