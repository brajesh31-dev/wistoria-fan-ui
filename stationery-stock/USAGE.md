# Use Stationery Stock

Open [source demo](index.html) from fresh state, using benign invented values.

1. fill `#count` with `10` → `#missing` text `7 missing items`.
2. click `#set` → `#missing` text `4 missing items`.
3. fill `#count` with `` → `#missing` text `4 missing items`.
4. click `#set` → `#missing` text `14 missing items`.
5. fill `#count` with `51` → `#missing` text `14 missing items`.
6. click `#set` → `#missing` text `14 missing items`.

Fixed target Paper10/Pencils8/Folders6, initial7/4/6. Update selected count integer0–50; blank coerces zero, invalid silently ignored. Missing sums max(0,target-stock); surplus cannot offset another item. No real inventory, procurement or commerce.

No actual school records, scheduling, engineering, navigation or external actions. [Testing](TESTING.md)
