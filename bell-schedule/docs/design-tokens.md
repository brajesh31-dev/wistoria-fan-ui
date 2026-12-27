# Bell Schedule: visual system and customization

[Stylesheet](../bell-schedule.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Static paper lesson cards with readable interval and suffix, no audio, real timetable or alert.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Pure toy minute arithmetic starts with native time h:m, four intervals of lesson length with breaks between starts. Formats time modulo24 and appends next day at absolute minutes>=1440. Invalid empty start clears rows but leaves previous summary. No bell audio, actual schedule, event, booking or clock.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
