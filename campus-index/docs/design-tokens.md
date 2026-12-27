# Campus Index: visual system and customization

[Stylesheet](../campus-index.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Decorative local square-grid, active styling and independent text. Preserve labels and toy boundaries.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Fixed three-by-three symbolic board with five named decorative cells and four Path fillers. Selection numeric index selects exactly one span via data-active and displays row letter plus one-based column and fictional label. No geography, real campus or navigation.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
