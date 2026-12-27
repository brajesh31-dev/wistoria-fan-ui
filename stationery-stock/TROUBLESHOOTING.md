# Troubleshooting Stationery Stock

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](stationery-stock.js) and actual load order. |
| Property edit has no effect | Dispatch wired native event instead of assignment alone. |
| Unexpected model | Fixed target Paper10/Pencils8/Folders6, initial7/4/6. Update selected count integer0–50; blank coerces zero, invalid silently ignored. Missing sums max(0,target-stock); surplus cannot offset another item. No real inventory, procurement or commerce. |
| Reload lost state | Expected ephemeral source. |
| Missing artwork | Existing authorized illustrated source distinct from strict package. |

Report commit, browser, viewport, native action and expected/observed text with invented values only. [Testing](TESTING.md)
