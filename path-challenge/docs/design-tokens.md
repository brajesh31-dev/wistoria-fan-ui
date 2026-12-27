# Path Challenge: visual system and customization

[Stylesheet](../path-challenge.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Decorative square glyph grid and independent step counter, not geographic map or routing guidance.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Fixed 4×4 local paper puzzle, blocked squares at indices5,6,10; accepted cardinal button moves change local symbolic index and increment steps. Out-of-bounds or blocked moves ignored. ARRIVED iff current toy cell15, can move afterwards. No real routing, navigation, geographic data or targeting.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
