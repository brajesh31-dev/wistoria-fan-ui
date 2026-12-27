# Testing Study Rotation

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repository root with existing pinned browser setup:

```sh
node --test study-rotation/tests/contract.test.cjs
TEST_ONLY=study-rotation node tools/test-components.cjs
```

New static test verifies exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. click `#profiles .profile:first-child button` → `#summary` text `1/16 COMPLETE · ROUND 1`.
2. click `#rotate` → `#summary` text `1/16 COMPLETE · ROUND 2`.
3. click `#profiles .profile:first-child button` → `#summary` text `2/16 COMPLETE · ROUND 2`.
4. click `#undo` → `#summary` text `1/16 COMPLETE · ROUND 2`.
5. click `#reset` → `#summary` text `0/16 COMPLETE · ROUND 1`.

Generated Record/Unrecord buttons expose pressed state and regain focus on toggle. Text count spans all 16 cells; neutral positional selectors avoid fixed names.

New fixtures source-derived; actual hosted browser verification pending. No download/audio/external action executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
