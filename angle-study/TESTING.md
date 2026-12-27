# Testing Angle Study

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repository root with existing pinned browser setup:

```sh
node --test angle-study/tests/contract.test.cjs
TEST_ONLY=angle-study node tools/test-components.cjs
```

New static test verifies exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. fill `#a` with `120` → `#difference` text `0° apart`.
2. fill `#b` with `300` → `#difference` text `180° apart`.
3. fill `#a` with `300` → `#difference` text `0° apart`.

Native labels and numeric text separation independent ray visuals.

New fixtures source-derived; actual hosted browser verification pending. No download/audio/external action executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
