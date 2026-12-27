# Number Grid: visual system and customization

[Stylesheet](../number-grid.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Decorative number board with legal movement and visible count; no real scoring or system controls.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Fixed 3×3 sliding paper puzzle 1…7,empty,8. Only nonempty tile adjacent orthogonally to empty is enabled. Click swaps it with blank and increments moves. Summary SOLVED exact ordered configuration; remains editable. Reset fixed board and counter.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
