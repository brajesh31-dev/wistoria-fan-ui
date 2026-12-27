# Glass Card Pairs: visual system and customization

[Stylesheet](../glass-card-pairs.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Symbol cards with visible glyph, index labels and disabled state. Avoid color-only match indications.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Eight fixed decorative symbols. First reveal disables its card; matching two moves indices into done, mismatch disables all buttons until Hide unmatched. Hide also available after one reveal. Reset clears shown and done with fixed deck.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
