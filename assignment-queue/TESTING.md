# Testing Assignment Queue

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repository root with existing pinned browser setup:

```sh
node --test assignment-queue/tests/contract.test.cjs
TEST_ONLY=assignment-queue node tools/test-components.cjs
```

New static test verifies exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. click `#process` → `#last` text `Last processed: Draw folio`.
2. click `#add` → `#summary` text `2 WAITING`.
3. click `#undo` → `#summary` text `3 WAITING`.
4. click `#process` → `#last` text `Last processed: Draw folio`.

Native task/day and disabled Process/Undo buttons; read first row and last processed separately.

New fixtures source-derived; actual hosted browser verification pending. No download/audio/external action executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
