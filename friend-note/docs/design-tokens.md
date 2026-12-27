# Friend Note: visual system and customization

[Stylesheet](../friend-note.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Paper note preview with text and independent sender/recipient labels, no actual stationery service or communication.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Local fictional text preview copies exact recipient, message, sender through textContent with Dear and From prefixes. Existing Export button constructs three newline-separated lines of text/plain local Blob; no actual transmission. Existing host defaults are named fictional labels, not required by generic runtime; new examples use only neutral inputs. Never click export in fixture.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
