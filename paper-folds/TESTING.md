# Testing Paper Folds

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repository root with existing pinned browser setup:

```sh
node --test paper-folds/tests/contract.test.cjs
TEST_ONLY=paper-folds node tools/test-components.cjs
```

New static test verifies exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. fill `#count` with `10` → `#summary` text `10 CREASES`.
2. fill `#angle` with `150` → `#summary` text `10 CREASES`.
3. fill `#count` with `3` → `#summary` text `3 CREASES`.

Native labelled ranges and textual count.

New fixtures source-derived; actual hosted browser verification pending. No download/audio/external action executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
