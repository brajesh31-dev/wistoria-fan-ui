# Testing Prism Notes

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repository root with existing pinned browser setup:

```sh
node --test prism-notes/tests/contract.test.cjs
TEST_ONLY=prism-notes node tools/test-components.cjs
```

New static test verifies exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. fill `#title` with `Sample folio` → `#summary` text `0 NOTES`.
2. fill `#body` with `Invented paper note.` → `#summary` text `0 NOTES`.
3. click `#add` → `#summary` text `1 NOTES`.
4. named `Remove Sample folio` → `#summary` text `0 NOTES`.

Native labelled fields, named Remove buttons, duplicates require row context; recreated rows may lose focus. Export disabled empty.

New fixtures source-derived; actual hosted browser verification pending. No download/audio/external action executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
