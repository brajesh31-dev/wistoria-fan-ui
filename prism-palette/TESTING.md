# Testing Prism Palette

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repository root with existing pinned browser setup:

```sh
node --test prism-palette/tests/contract.test.cjs
TEST_ONLY=prism-palette node tools/test-components.cjs
```

New static test verifies exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. fill `#hue` with `360` → `#color` text `HSL 360 / 55%`.
2. fill `#sat` with `0` → `#color` text `HSL 360 / 0%`.
3. fill `#hue` with `0` → `#color` text `HSL 0 / 0%`.

Native ranges and text hue/saturation, not all face lightness encoded in summary.

New fixtures source-derived; actual hosted browser verification pending. No download/audio/external action executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
