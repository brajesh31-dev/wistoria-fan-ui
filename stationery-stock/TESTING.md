# Testing Stationery Stock

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repository root with existing pinned browser setup:

```sh
node --test stationery-stock/tests/contract.test.cjs
TEST_ONLY=stationery-stock node tools/test-components.cjs
```

New static test verifies exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. fill `#count` with `10` → `#missing` text `7 missing items`.
2. click `#set` → `#missing` text `4 missing items`.
3. fill `#count` with `` → `#missing` text `4 missing items`.
4. click `#set` → `#missing` text `14 missing items`.
5. fill `#count` with `51` → `#missing` text `14 missing items`.
6. click `#set` → `#missing` text `14 missing items`.

Native labels, per-category and total missing text; invalid has no status, compare actual state.

New fixtures source-derived; actual hosted browser verification pending. No download/audio/external action executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
