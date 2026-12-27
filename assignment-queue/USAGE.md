# Use Assignment Queue

Open [source demo](index.html) from fresh state, using benign invented values.

1. click `#process` → `#last` text `Last processed: Draw folio`.
2. click `#add` → `#summary` text `2 WAITING`.
3. click `#undo` → `#summary` text `3 WAITING`.
4. click `#process` → `#last` text `Last processed: Draw folio`.

Initial mock days3/1, sort numeric day ascending with stable ties in current array order. Add trims task and selected day; duplicates allowed. Process removes earliest object to history; Undo appends latest processed to array, can change ties. No real scheduling or assignments.

No actual school records, scheduling, engineering, navigation or external actions. [Testing](TESTING.md)
