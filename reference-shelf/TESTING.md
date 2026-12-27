# Testing Reference Shelf

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repository root with existing pinned browser setup:

```sh
node --test reference-shelf/tests/contract.test.cjs
TEST_ONLY=reference-shelf node tools/test-components.cjs
```

New static test verifies exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. select `#sort` with `height` → `#summary` text `Glass / History / Atlas / Studies`.
2. press `#reverse` with `Space` → `#summary` text `Studies / Atlas / History / Glass`.
3. select `#sort` with `title` → `#summary` text `Studies / History / Glass / Atlas`.

Native select/checkbox, full textual title sequence independent of heights/colors.

New fixtures source-derived; actual hosted browser verification pending. No download/audio/external action executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
