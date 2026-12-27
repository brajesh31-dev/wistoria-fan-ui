# Testing Polygon Folio

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repository root with existing pinned browser setup:

```sh
node --test polygon-folio/tests/contract.test.cjs
TEST_ONLY=polygon-folio node tools/test-components.cjs
```

New static test verifies exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. fill `#sides` with `12` → `#summary` text `12 VERTICES`.
2. fill `#rotate` with `90` → `#summary` text `12 VERTICES`.
3. fill `#radius` with `40` → `#summary` text `12 VERTICES`.

Native range labels and vertex count independently readable.

New fixtures source-derived; actual hosted browser verification pending. No download/audio/external action executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
