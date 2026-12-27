# Data contract: Stationery Stock

Fixed target Paper10/Pencils8/Folders6, initial7/4/6. Update selected count integer0–50; blank coerces zero, invalid silently ignored. Missing sums max(0,target-stock); surplus cannot offset another item. No real inventory, procurement or commerce.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#stock` | `HTMLDivElement` |  |
| `#missing` | `HTMLParagraphElement` |  |

State ephemeral source closure/input/DOM only. No real records, external accounts, financial, medical or scheduling service. Shared helper presence not proof of wired export; explicit Download local only. Reload resets. [Exact contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
