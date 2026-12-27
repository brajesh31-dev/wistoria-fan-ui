# Troubleshooting Elective Planner

| Symptom | Review |
|---|---|
| Initial model absent | Check [markup](index.html), [script](elective-planner.js) and actual load order. |
| Property edit has no effect | Dispatch wired native event instead of assignment alone. |
| Unexpected model | Five fixed invented electives with mock credits, cap6. Click selected toggles off; click unselected accepts only if fits, otherwise error and no state change. Clear empties selection; previous status may remain. No actual admissions, student records or finances. |
| Reload lost state | Expected ephemeral source. |
| Missing artwork | Existing authorized illustrated source distinct from strict package. |

Report commit, browser, viewport, native action and expected/observed text with invented values only. [Testing](TESTING.md)
