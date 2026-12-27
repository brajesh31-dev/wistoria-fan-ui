# Testing Elective Planner

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repository root with existing pinned browser setup:

```sh
node --test elective-planner/tests/contract.test.cjs
TEST_ONLY=elective-planner node tools/test-components.cjs
```

New static test verifies exact runtime/art hashes, native IDs/types and fixture structure without browser.

1. named `Geometry · 3 credits` → `#remaining` text `3 credits left`.
2. named `Decorative glass · 3 credits` → `#remaining` text `0 credits left`.
3. named `Campus journal · 1 credits` → `#status` text `Credit budget exceeded`.
4. named `Geometry · 3 credits` → `#remaining` text `3 credits left`.
5. click `#clear` → `#summary` text `0 ELECTIVES`.

Generated buttons include credits and aria-pressed, no explicit focus restore after redraw. Rejected choices remain enabled; use remaining/count text.

New fixtures source-derived; actual hosted browser verification pending. No download/audio/external action executed. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
