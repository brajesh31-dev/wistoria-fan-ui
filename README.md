# Wistoria: Wand and Sword – Unofficial Fan UI

25 independent functional fictional academy studies, decorative geometry, campus records and paper puzzles. Inspired by [Wistoria: Wand and Sword](https://wistoria-anime-en.com/) Season 2, ranked #3 in [Anime Corner Spring 2026 Anime of the Season](https://animecorner.me/spring-2026-anime-of-the-season-rankings/) and [Anime Trending Spring 2026 genre award winner](https://www.animetrending.com/ata/seasonal/winners/spring-2026). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not clinical assessment or personal profiling; no external actions.

Open index.html in a browser using a local static server. Each component also works directly from its folder without a network or package dependencies.

## Components

- [Study Rotation](study-rotation/): Rotate four illustrated students through distinct peaceful study stations, record their completed lessons in a student-by-subject grid and undo each rotation or check-in.
- [Elective Planner](elective-planner/): Choose fictional elective classes within a six-credit budget, see the remaining credits and remove selections.
- [Reference Shelf](reference-shelf/): Sort fictional reference books by height or title, reverse the order and view the illustrated shelf.
- [Schedule Conflicts](schedule-conflicts/): Compare two fictional class time ranges and calculate their overlap on an actual timeline.
- [Prism Notes](prism-notes/): Create fictional geometry study notes with a category, keep all entries in local session and download them as text.
- [Assignment Queue](assignment-queue/): Prioritize fictional assignment slips by due day and process the earliest one; undo a processed entry.
- [Stationery Stock](stationery-stock/): Compare fictional stock counts with target quantities and calculate the total shortage.
- [Prism Palette](prism-palette/): Adjust hue and saturation of a decorative digital prism and view its computed HSL swatch.
- [Polygon Folio](polygon-folio/): Draw a decorative regular polygon with adjustable number of vertices, rotation and radius.
- [Glass Mosaic](glass-mosaic/): Paint decorative glass panes with optional vertical symmetry, count the painted panes and undo.
- [Angle Study](angle-study/): Compare two decorative rays and calculate their smaller angular separation; visualize both rays.
- [Star Pattern](star-pattern/): Create a decorative concentric star pattern with adjustable rings and alternating colors.
- [Paper Folds](paper-folds/): Preview purely decorative folded paper with adjustable crease count and opening angle.
- [Satchel Check](satchel-check/): Pack fictional school items within a ten-point capacity; remove items and show remaining space.
- [Campus Index](campus-index/): Select fictional campus buildings and highlight their location on an academic map with accessible coordinates.
- [Bell Schedule](bell-schedule/): Calculate fictional class end times from a start time, lesson length and break duration; display four consecutive sessions.
- [Club Notices](club-notices/): Filter fictional campus club notices by topic and day, and show an accurate matching count.
- [Study Progress](study-progress/): Track fictional practice pages completed across three subjects, calculate an overall weighted percentage and show per-subject meters.
- [Friend Note](friend-note/): Compose a friendly fictional academic note with a live preview and download a local plain-text copy.
- [Number Grid](number-grid/): Slide neighboring numbered tiles into the empty position to solve a simple deterministic puzzle and count moves.
- [Glass Card Pairs](glass-card-pairs/): Reveal two decorative glass motif cards to find matching pairs and hide unmatched cards.
- [Path Challenge](path-challenge/): Guide a marker through a peaceful fictional academy path puzzle, count valid steps and reset.
- [Pattern Complete](pattern-complete/): Identify the missing decorative shape in repeating sequences and check the answer.
- [Symbol Sort](symbol-sort/): Place six decorative geometric tokens into a board to match a reference pattern, tally matches and undo each placement.
- [Folio Sequence](folio-sequence/): Reorder four caption cards into the sequence of a fictional academic project and check the result.

## Verification

Run `node tools/verify-all.cjs` with Playwright installed and `bash tools/verify-pack.sh` for clean offline local archive installations. No npm registry publication.
