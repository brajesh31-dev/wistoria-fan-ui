# Wistoria: Wand and Sword – Unofficial Fan UI

25 independent functional fictional academy studies, decorative geometry, campus records and paper puzzles. Inspired by [Wistoria: Wand and Sword](https://wistoria-anime-en.com/) Season 2, ranked #3 in [Anime Corner Spring 2026 Anime of the Season](https://animecorner.me/spring-2026-anime-of-the-season-rankings/) and [Anime Trending Spring 2026 genre award winner](https://www.animetrending.com/ata/seasonal/winners/spring-2026). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not clinical assessment or personal profiling; no external actions.

![Existing original green glass academic folio cover](art/diary-cover.webp)

[Live source gallery](https://brajesh31-dev.github.io/wistoria-fan-ui/) · [Design](DESIGN.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md)

**25 independent native controls · 26 existing illustrations · fictional local models · zero runtime dependencies.** Collegiate blue, green glass and cream paper panels pair textured illustrations with actual editable native model state. Use invented records only: no actual student records, real communications, clinical assessment, navigation, targeting or weapon engineering.

## Contents

- [Run locally](#run-locally)
- [Components](#components)
- [Worked chapter recipes](#worked-chapter-recipes)
- [Architecture](#architecture)
- [Strict distribution](#strict-distribution)
- [Verification and accessibility](#verification-and-accessibility)
- [Governance](#governance)

## Run locally

Serve complete authorized source over loopback:

    python3 -m http.server 8080 --bind 127.0.0.1

Open localhost:8080. Filter and search the original chapter cards, select Try to load a standalone page in a same-origin preview, or open its independent link. Filtering changes visible cards, not the chapter model; changing preview document or reloading initializes local state. Native runtime requires no account or external service.

The actual gallery categories:

- Academy: 7 controls.
- Geometry: 6 controls.
- Campus: 6 controls.
- Puzzles: 6 controls.

## Components

All source pages and 26 existing illustration references are preserved. 24 individual original-code GitHub versions and the umbrella have been verified; Study Rotation remains source-only due fixed artwork and named runtime.

| Group | Chapter and source art | Functional model | Verified GitHub strict v0.1.0 |
|---|---|---|---|
| Academy | ![Existing Study Rotation illustration](study-rotation/assets/study-rotation.webp) [Study Rotation](study-rotation/) | Rotate four illustrated students through distinct peaceful study stations, record their completed lessons in a student-by-subject grid and undo each rotation or check-in. | Source-only (fixed CSS art/named runtime) |
| Academy | ![Existing Elective Planner illustration](elective-planner/assets/elective-planner.webp) [Elective Planner](elective-planner/) | Choose fictional elective classes within a six-credit budget, see the remaining credits and remove selections. | @brajesh31-dev/wistoria-elective-planner@0.1.0 (GitHub verified) |
| Academy | ![Existing Reference Shelf illustration](reference-shelf/assets/reference-shelf.webp) [Reference Shelf](reference-shelf/) | Sort fictional reference books by height or title, reverse the order and view the illustrated shelf. | @brajesh31-dev/wistoria-reference-shelf@0.1.0 (GitHub verified) |
| Academy | ![Existing Schedule Conflicts illustration](schedule-conflicts/assets/schedule-conflicts.webp) [Schedule Conflicts](schedule-conflicts/) | Compare two fictional class time ranges and calculate their overlap on an actual timeline. | @brajesh31-dev/wistoria-schedule-conflicts@0.1.0 (GitHub verified) |
| Academy | ![Existing Prism Notes illustration](prism-notes/assets/prism-notes.webp) [Prism Notes](prism-notes/) | Create fictional geometry study notes with a category, keep all entries in local session and download them as text. | @brajesh31-dev/wistoria-prism-notes@0.1.0 (GitHub verified) |
| Academy | ![Existing Assignment Queue illustration](assignment-queue/assets/assignment-queue.webp) [Assignment Queue](assignment-queue/) | Prioritize fictional assignment slips by due day and process the earliest one; undo a processed entry. | @brajesh31-dev/wistoria-assignment-queue@0.1.0 (GitHub verified) |
| Academy | ![Existing Stationery Stock illustration](stationery-stock/assets/stationery-stock.webp) [Stationery Stock](stationery-stock/) | Compare fictional stock counts with target quantities and calculate the total shortage. | @brajesh31-dev/wistoria-stationery-stock@0.1.0 (GitHub verified) |
| Geometry | ![Existing Prism Palette illustration](prism-palette/assets/prism-palette.webp) [Prism Palette](prism-palette/) | Adjust hue and saturation of a decorative digital prism and view its computed HSL swatch. Pure decorative graphics only; no practical engineering, navigation or targeting. | @brajesh31-dev/wistoria-prism-palette@0.1.0 (GitHub verified) |
| Geometry | ![Existing Polygon Folio illustration](polygon-folio/assets/polygon-folio.webp) [Polygon Folio](polygon-folio/) | Draw a decorative regular polygon with adjustable number of vertices, rotation and radius. Pure decorative graphics only; no practical engineering, navigation or targeting. | @brajesh31-dev/wistoria-polygon-folio@0.1.0 (GitHub verified) |
| Geometry | ![Existing Glass Mosaic illustration](glass-mosaic/assets/glass-mosaic.webp) [Glass Mosaic](glass-mosaic/) | Paint decorative glass panes with optional vertical symmetry, count the painted panes and undo. | @brajesh31-dev/wistoria-glass-mosaic@0.1.0 (GitHub verified) |
| Geometry | ![Existing Angle Study illustration](angle-study/assets/angle-study.webp) [Angle Study](angle-study/) | Compare two decorative rays and calculate their smaller angular separation; visualize both rays. Pure decorative graphics only; no practical engineering, navigation or targeting. | @brajesh31-dev/wistoria-angle-study@0.1.0 (GitHub verified) |
| Geometry | ![Existing Star Pattern illustration](star-pattern/assets/star-pattern.webp) [Star Pattern](star-pattern/) | Create a decorative concentric star pattern with adjustable rings and alternating colors. Pure decorative graphics only; no practical engineering, navigation or targeting. | @brajesh31-dev/wistoria-star-pattern@0.1.0 (GitHub verified) |
| Geometry | ![Existing Paper Folds illustration](paper-folds/assets/paper-folds.webp) [Paper Folds](paper-folds/) | Preview purely decorative folded paper with adjustable crease count and opening angle. Pure decorative graphics only; no practical engineering, navigation or targeting. | @brajesh31-dev/wistoria-paper-folds@0.1.0 (GitHub verified) |
| Campus | ![Existing Satchel Check illustration](satchel-check/assets/satchel-check.webp) [Satchel Check](satchel-check/) | Pack fictional school items within a ten-point capacity; remove items and show remaining space. | @brajesh31-dev/wistoria-satchel-check@0.1.0 (GitHub verified) |
| Campus | ![Existing Campus Index illustration](campus-index/assets/campus-index.webp) [Campus Index](campus-index/) | Fixed paper-grid label and highlighted decorative cell; no actual floor plan or navigation. | @brajesh31-dev/wistoria-campus-index@0.1.0 (GitHub verified) |
| Campus | ![Existing Bell Schedule illustration](bell-schedule/assets/bell-schedule.webp) [Bell Schedule](bell-schedule/) | Calculate fictional class end times from a start time, lesson length and break duration; display four consecutive sessions. | @brajesh31-dev/wistoria-bell-schedule@0.1.0 (GitHub verified) |
| Campus | ![Existing Club Notices illustration](club-notices/assets/club-notices.webp) [Club Notices](club-notices/) | Filter fictional campus club notices by topic and day, and show an accurate matching count. | @brajesh31-dev/wistoria-club-notices@0.1.0 (GitHub verified) |
| Campus | ![Existing Study Progress illustration](study-progress/assets/study-progress.webp) [Study Progress](study-progress/) | Track fictional practice pages completed across three subjects, calculate an overall weighted percentage and show per-subject meters. | @brajesh31-dev/wistoria-study-progress@0.1.0 (GitHub verified) |
| Campus | ![Existing Friend Note illustration](friend-note/assets/friend-note.webp) [Friend Note](friend-note/) | Generic fictional recipient/message/sender preview, no actual sending or export. | @brajesh31-dev/wistoria-friend-note@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Number Grid illustration](number-grid/assets/number-grid.webp) [Number Grid](number-grid/) | Slide neighboring numbered tiles into the empty position to solve a simple deterministic puzzle and count moves. | @brajesh31-dev/wistoria-number-grid@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Glass Card Pairs illustration](glass-card-pairs/assets/glass-card-pairs.webp) [Glass Card Pairs](glass-card-pairs/) | Reveal two decorative glass motif cards to find matching pairs and hide unmatched cards. | @brajesh31-dev/wistoria-glass-card-pairs@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Path Challenge illustration](path-challenge/assets/path-challenge.webp) [Path Challenge](path-challenge/) | Local paper marker puzzle with blocked moves ignored, no real directions or route. | @brajesh31-dev/wistoria-path-challenge@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Pattern Complete illustration](pattern-complete/assets/pattern-complete.webp) [Pattern Complete](pattern-complete/) | Identify the missing decorative shape in repeating sequences and check the answer. | @brajesh31-dev/wistoria-pattern-complete@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Symbol Sort illustration](symbol-sort/assets/symbol-sort.webp) [Symbol Sort](symbol-sort/) | Place six decorative geometric tokens into a board to match a reference pattern, tally matches and undo each placement. | @brajesh31-dev/wistoria-symbol-sort@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Folio Sequence illustration](folio-sequence/assets/folio-sequence.webp) [Folio Sequence](folio-sequence/) | Reorder four caption cards into the sequence of a fictional academic project and check the result. | @brajesh31-dev/wistoria-folio-sequence@0.1.0 (GitHub verified) |

## Worked chapter recipes

Expected synthetic native actions from actual source/test logic, not a newly observed browser pass. No actual files exported, communications, bookings, personal record processing or sound generation in this audit.

### Study Rotation

**Try:** Record first illustrated student’s Research via Enter; Rotate; record new Geometry lesson; Undo twice.

**Expected:** 1/16 COMPLETE · ROUND 1; then 2/16 COMPLETE · ROUND 2; Undo restores 1/16 round2 then original station.

**Model boundary:** Independent 4×4 student/subject matrix, station offset and cloned snapshots. Focus follows check/uncheck; fixed art/named runtime held. No actual student record. See [source page](study-rotation/index.html), [runtime](study-rotation/study-rotation.js) and [style](study-rotation/study-rotation.css).

### Elective Planner

**Try:** Choose Geometry and Decorative glass, then Campus journal.

**Expected:** 0 credits left; exceeded warning on third.

**Model boundary:** Six artificial credits, selected toggles remove; no real enrollment or achievement. See [source page](elective-planner/index.html), [runtime](elective-planner/elective-planner.js) and [style](elective-planner/elective-planner.css).

### Reference Shelf

**Try:** Sort by height then Reverse.

**Expected:** Glass first then Studies first.

**Model boundary:** Fixed fictional shelf projection, no actual library service. See [source page](reference-shelf/index.html), [runtime](reference-shelf/reference-shelf.js) and [style](reference-shelf/reference-shelf.css).

### Schedule Conflicts

**Try:** Set second mock start90 then30.

**Expected:** 0 min overlap then 30 min overlap.

**Model boundary:** Nonnegative interval intersection of toy class range; no actual booking. See [source page](schedule-conflicts/index.html), [runtime](schedule-conflicts/schedule-conflicts.js) and [style](schedule-conflicts/schedule-conflicts.css).

### Prism Notes

**Try:** Add default fictional note then remove its row.

**Expected:** 1 NOTES then 0 NOTES.

**Model boundary:** Trim title/body, category, insertion order; local optional text definition only, no actual file/note sharing. See [source page](prism-notes/index.html), [runtime](prism-notes/prism-notes.js) and [style](prism-notes/prism-notes.css).

### Assignment Queue

**Try:** Process, Add default note, Undo.

**Expected:** Last processed: Draw folio; Library diagram first after add; Draw folio first after Undo.

**Model boundary:** Earliest due-day sorted projection, undo restores processed object, not later addition. Mock tasks only. See [source page](assignment-queue/index.html), [runtime](assignment-queue/assignment-queue.js) and [style](assignment-queue/assignment-queue.css).

### Stationery Stock

**Try:** Set initial count10, then Pencils8.

**Expected:** 4 missing items then 0 missing items.

**Model boundary:** Sum positive individual shortfalls, surplus cannot cancel other deficits; no real inventory or purchases. See [source page](stationery-stock/index.html), [runtime](stationery-stock/stationery-stock.js) and [style](stationery-stock/stationery-stock.css).

### Prism Palette

**Try:** Set hue to240.

**Expected:** HSL 240 / 55%; decorative polygon fill uses selected hue.

**Model boundary:** Digital colors only, no optics, engineering or material guidance. See [source page](prism-palette/index.html), [runtime](prism-palette/prism-palette.js) and [style](prism-palette/prism-palette.css).

### Polygon Folio

**Try:** Set ten sides then radius50.

**Expected:** Ten decorative polygon vertices; circle radius50.

**Model boundary:** Abstract visual geometry, no actual manufacturing or functional hardware. See [source page](polygon-folio/index.html), [runtime](polygon-folio/polygon-folio.js) and [style](polygon-folio/polygon-folio.css).

### Glass Mosaic

**Try:** Paint Pane1 with mirror enabled; Undo.

**Expected:** 2 PAINTED, corresponding mirrored pane colored; 0 PAINTED after Undo.

**Model boundary:** Vertical reflection and snapshot history, decorative mosaic only. See [source page](glass-mosaic/index.html), [runtime](glass-mosaic/glass-mosaic.js) and [style](glass-mosaic/glass-mosaic.css).

### Angle Study

**Try:** Adjust the two abstract ray values across circular wrap.

**Expected:** 20° apart in fixture; two decorative line elements.

**Model boundary:** Smaller circular separation, not actual orientation, navigation, targeting or weapon engineering. See [source page](angle-study/index.html), [runtime](angle-study/angle-study.js) and [style](angle-study/angle-study.css).

### Star Pattern

**Try:** Set rings5 then points10.

**Expected:** Five decorative polygons, first contains 20 vertices.

**Model boundary:** Alternating decorative star vertices; no actual astronomy or hardware. See [source page](star-pattern/index.html), [runtime](star-pattern/star-pattern.js) and [style](star-pattern/star-pattern.css).

### Paper Folds

**Try:** Set nine creases and opening angle60.

**Expected:** Nine decorative polygons; 9 CREASES.

**Model boundary:** Visual paper fan-like model, no practical cutting or fabrication, weapon or mechanical guidance. See [source page](paper-folds/index.html), [runtime](paper-folds/paper-folds.js) and [style](paper-folds/paper-folds.css).

### Satchel Check

**Try:** Pack default paper token four times; remove first Books row.

**Expected:** 9/10 PACKED with exceeded warning; 6/10 PACKED after removal.

**Model boundary:** Toy points and repeated token rows; rejected entry does not alter total. No actual travel or school packing advice. See [source page](satchel-check/index.html), [runtime](satchel-check/satchel-check.js) and [style](satchel-check/satchel-check.css).

### Campus Index

**Try:** Select Glass pavilion in fictional map.

**Expected:** C3 · Glass pavilion and highlighted matching cell.

**Model boundary:** Fixed 3×3 paper grid with label, not actual floor plan, geography, directions or targeting. See [source page](campus-index/index.html), [runtime](campus-index/campus-index.js) and [style](campus-index/campus-index.css).

### Bell Schedule

**Try:** Set 09:00, lesson50, break10.

**Expected:** Class 2 · 10:00–10:50.

**Model boundary:** Four model intervals, modulo day labels; no actual class scheduling, travel or booking. See [source page](bell-schedule/index.html), [runtime](bell-schedule/bell-schedule.js) and [style](bell-schedule/bell-schedule.css).

### Club Notices

**Try:** Choose Monday then query Geometry.

**Expected:** 2 NOTICES then 1 NOTICES.

**Model boundary:** Fixed fictional items and intersecting filters, not real notice feed. See [source page](club-notices/index.html), [runtime](club-notices/club-notices.js) and [style](club-notices/club-notices.css).

### Study Progress

**Try:** Set Research10, Geometry20, Journal5.

**Expected:** 100% complete; 35/35 PAGES.

**Model boundary:** Aggregate numerator over 35 target pages, not mean of percent or learner assessment. See [source page](study-progress/index.html), [runtime](study-progress/study-progress.js) and [style](study-progress/study-progress.css).

### Friend Note

**Try:** Enter neutral fictional recipient Reader.

**Expected:** Dear Reader, preview.

**Model boundary:** Native recipient/message/sender fields generic; no actual sending, record or file export. See [source page](friend-note/index.html), [runtime](friend-note/friend-note.js) and [style](friend-note/friend-note.css).

### Number Grid

**Try:** Activate adjacent Tile8 then Reset.

**Expected:** SOLVED, 1 moves; 0 moves after Reset.

**Model boundary:** Local 3×3 sliding puzzle, only adjacent empty-cell movement. No gambling. See [source page](number-grid/index.html), [runtime](number-grid/number-grid.js) and [style](number-grid/number-grid.css).

### Glass Card Pairs

**Try:** Reveal Glass card1 and6; Reset.

**Expected:** 1/4 MATCHED then 0/4 MATCHED.

**Model boundary:** Fixed decorative matching, explicit hide/reset; no gambling. See [source page](glass-card-pairs/index.html), [runtime](glass-card-pairs/glass-card-pairs.js) and [style](glass-card-pairs/glass-card-pairs.css).

### Path Challenge

**Try:** Make one valid paper-marker move then a blocked move.

**Expected:** 1 steps unchanged for blocked action.

**Model boundary:** Fixed 4×4 abstract puzzle, accepted move counter; arrival status not terminal lock. No actual navigation or targeting. See [source page](path-challenge/index.html), [runtime](path-challenge/path-challenge.js) and [style](path-challenge/path-challenge.css).

### Pattern Complete

**Try:** Choose circle, Next, then diamond.

**Expected:** Correct then Try again.

**Model boundary:** Fixed repeating sequence answer, not personal profile or assessment. See [source page](pattern-complete/index.html), [runtime](pattern-complete/pattern-complete.js) and [style](pattern-complete/pattern-complete.css).

### Symbol Sort

**Try:** Paint Token1, choose circle and Token2, Undo.

**Expected:** 1/6 CORRECT then 2/6, then 1/6 CORRECT.

**Model boundary:** Each cell stores selected decorative symbol, exact target comparison and snapshot undo. See [source page](symbol-sort/index.html), [runtime](symbol-sort/symbol-sort.js) and [style](symbol-sort/symbol-sort.css).

### Folio Sequence

**Try:** Check initial, Up Research then Up Review, Check.

**Expected:** TRY AGAIN then CORRECT.

**Model boundary:** Adjacent reordering and explicit Check on four invented titles; no real workflow or external actions. See [source page](folio-sequence/index.html), [runtime](folio-sequence/folio-sequence.js) and [style](folio-sequence/folio-sequence.css).

## Architecture

The gallery selects an actual local document, rather than simulating a control. Each standalone chapter owns matching native HTML, JS IIFE, CSS and illustration. Selectors are document-local by design; do not combine multiple components with colliding IDs in one document. Each script receives genuine native input/change/click events and projects closure state into text, SVG or CSS. No shared backend, exported constructor, custom-element registration or documented custom event API.

```mermaid
flowchart TD
  A[Illustrated source gallery] --> B[Search and category]
  B --> C[Independent iframe]
  C --> D[Native labels and input handlers]
  D --> E[Fictional local state]
  E --> F[Text, CSS or decorative SVG]
  E --> G[Optional local file definition]
  H[Strict original-code archive] --> I[Actual installed JS and CSS]
  I --> J[Compatible isolated host document]
  J --> K[Exact response bytes and state evidence]
```

Strict consumers supply their own compatible labels, IDs, cleared visuals and local synthetic values before script executes. Existing authorized source markup/art can be test fixture outside archive, never package bytes. See [Architecture](docs/ARCHITECTURE.md), [Installation](docs/INSTALLATION.md).

## Strict distribution

Baseline 5cb3221ad55258bb7e46d58fada41ca1380addfd. This audit establishes no historical release or registry availability; original manifest version is not publication. Private source guards are enabled for all 26 illustrated manifests while retaining their names and versions. Source archive verifier expects illustrated HTML/WebP, not strict original-code distribution proof.

Verified GitHub strict v0.1.0: 24 reviewed generic original JS/CSS pairs plus umbrella @brajesh31-dev/wistoria-fan-ui; Study Rotation held source-only because of fixed artwork and named runtime. Friend Note generic host values should be neutral. No rewriting to force eligibility. Three destination/scope forms (organization GitHub, personal npm, organization npm) contain 25 identities each, 75 offline-verified archive variants (50 personal and organization npm forms, 25 GitHub form). Public npm staging deferred.

Strict packages omit HTML, all source or neutral replacement art, examples, new source-side types, named franchise values, media/audio/tools/dependencies. Allow exact original eligible scripts/styles, approved code-focused docs/license/metadata only.

For a verified release archive, install in isolated consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Review actual exports and independent source DOM API, supply compatible labeled neutral host markup and cleared artwork, and verify actual installed browser JS/CSS bytes, not source fallback. [Package inventory](docs/PACKAGES.md), [Release](docs/RELEASE.md).

## Verification and accessibility

Existing suite defines all 25 chapters at 930, 390 and 320 CSS pixels (75 cases), plus three gallery width cases. Image decode, initial horizontal overflow, native interaction assertions, console errors, small reduced-motion context. Original suite includes local file export cases; this documentation audit does not invoke them. In separately authorized test runtime:

    TEST_ONLY=stationery-stock,glass-mosaic,number-grid node tools/test-components.cjs

Source and archive/browser installed proof remain independent. Existing source offline archive verifier covers 26 art-bearing manifests; it is not strict candidate verification. Separate hosted verification and actual registry/release evidence are recorded below. See [Testing](docs/TESTING.md).

Native labels and focus-visible styles, text count/validation, keyboard controls and reduced motion require actual review. Rebuilt profile, note rows, glass cells and puzzle controls may replace focused nodes; test after updates. Decorative geometry and toy page/credit counts are not real student assessments, engineering or navigation guidance. No certification. See [Accessibility](docs/ACCESSIBILITY.md).

## Governance

| Guide | Purpose |
|---|---|
| [Architecture](docs/ARCHITECTURE.md), [Installation](docs/INSTALLATION.md) | Native source and strict host |
| [Packages](docs/PACKAGES.md), [Release](docs/RELEASE.md) | Strict original-code and independent evidence |
| [Testing](docs/TESTING.md), [Accessibility](docs/ACCESSIBILITY.md) | Native state and remaining limits |
| [Security](SECURITY.md), [Privacy](PRIVACY.md) | Private reports and synthetic local data |
| [Design](DESIGN.md), [Notice](NOTICE.md), [License](LICENSE) | Rights and design |
| [Contributing](CONTRIBUTING.md), [Support](SUPPORT.md), [Conduct](CODE_OF_CONDUCT.md), [Changelog](CHANGELOG.md) | Meaningful maintenance |

No actual records, commerce, finances, health assessment, reservations, communications, weapon engineering, navigation, targeting, music/audio or file export performed by this audit.

## Verified distribution

The [release inventory](docs/STAGING-INVENTORY.md) records 25 public GitHub package versions and named prereleases (24 controls plus umbrella) with 75 matching release attachments; 50 npm scope-specific archives are prepared offline, not submitted.

    npm install @brajesh31-dev/wistoria-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

### Public versioned downloads

[Umbrella v0.1.0 archive](https://github.com/brajesh31-dev/wistoria-fan-ui/releases/download/v0.1.0/brajesh31-dev-wistoria-fan-ui-0.1.0.tgz) · [Glass Mosaic v0.1.0 archive](https://github.com/brajesh31-dev/wistoria-fan-ui/releases/download/glass-mosaic-v0.1.0/brajesh31-dev-wistoria-glass-mosaic-0.1.0.tgz). Both downloaded without authentication, matched their recorded SHA-256, and installed independently in clean offline consumers with scripts disabled. GitHub Packages may require registry authentication; use versioned release links rather than Latest for previews.
