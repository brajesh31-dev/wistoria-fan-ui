# Testing Glass Mosaic

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repository root with existing pinned browser setup:

```sh
node --test glass-mosaic/tests/contract.test.cjs
TEST_ONLY=glass-mosaic node tools/test-components.cjs
```

New static test verifies exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. named `Pane 1` → `#summary` text `2 PAINTED`.
2. click `#clear` → `#summary` text `0 PAINTED`.
3. click `#undo` → `#summary` text `2 PAINTED`.
4. press `#mirror` with `Space` → `#summary` text `2 PAINTED`.
5. named `Pane 2` → `#summary` text `3 PAINTED`.

Generated Pane labels only index, not filled/color, redraw no focus restoration. Count and Undo state text/native.

New fixtures source-derived; actual hosted browser verification pending. No download/audio/external action executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
