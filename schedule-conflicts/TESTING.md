# Testing Schedule Conflicts

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repository root with existing pinned browser setup:

```sh
node --test schedule-conflicts/tests/contract.test.cjs
TEST_ONLY=schedule-conflicts node tools/test-components.cjs
```

New static test verifies exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. fill `#b` with `60` → `#result` text `0 min overlap`.
2. fill `#b` with `20` → `#result` text `30 min overlap`.
3. fill `#bd` with `15` → `#result` text `15 min overlap`.

Native labelled ranges, overlap text supplements visual track.

New fixtures source-derived; actual hosted browser verification pending. No download/audio/external action executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
