# Pattern Complete: visual system and customization

[Stylesheet](../pattern-complete.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Static symbol strip and native choice buttons with textual feedback; decorative puzzle only.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Three fixed six-symbol puzzles display first five and question mark. Four answer buttons compare chosen glyph with omitted last; result Correct or Try again. Does not replace question mark or lock board. Next cycles modulo3, resets result to Choose shape. No actual evaluation record.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
