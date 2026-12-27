# Testing Star Pattern

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repository root with existing pinned browser setup:

```sh
node --test star-pattern/tests/contract.test.cjs
TEST_ONLY=star-pattern node tools/test-components.cjs
```

New static test verifies exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. fill `#rings` with `5` → `#summary` text `5 RINGS`.
2. fill `#points` with `12` → `#summary` text `5 RINGS`.
3. press `#alternate` with `Space` → `#summary` text `5 RINGS`.
4. fill `#rings` with `1` → `#summary` text `1 RINGS`.

Native ranges and checkbox, textual count supplements image.

New fixtures source-derived; actual hosted browser verification pending. No download/audio/external action executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
