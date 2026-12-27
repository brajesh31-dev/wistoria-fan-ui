# Study Progress: visual system and customization

[Stylesheet](../study-progress.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Three folio cards and native progress bar per category, summary count and percentage; keep units and independent readability.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Three native range counts with fixed maxima10,20,5. Each rendered card contains label/current/max and native progress. Summary sums pages and overall rounds 100*sum/35 to nearest integer, not mean of independent percentages. Fictional paper progress only, no real student assessment.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
