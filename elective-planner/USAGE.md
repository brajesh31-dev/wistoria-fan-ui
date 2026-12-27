# Use Elective Planner

Open [source demo](index.html) from fresh state, using benign invented values.

1. named `Geometry · 3 credits` → `#remaining` text `3 credits left`.
2. named `Decorative glass · 3 credits` → `#remaining` text `0 credits left`.
3. named `Campus journal · 1 credits` → `#status` text `Credit budget exceeded`.
4. named `Geometry · 3 credits` → `#remaining` text `3 credits left`.
5. click `#clear` → `#summary` text `0 ELECTIVES`.

Five fixed invented electives with mock credits, cap6. Click selected toggles off; click unselected accepts only if fits, otherwise error and no state change. Clear empties selection; previous status may remain. No actual admissions, student records or finances.

No actual school records, scheduling, engineering, navigation or external actions. [Testing](TESTING.md)
