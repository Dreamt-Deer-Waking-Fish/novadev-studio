# Changelog — TP-20261211-T03 (`sample-messy-sales.csv`)

## 1. Row-Count Reconciliation
| Metric | Count | Notes |
| :--- | :---: | :--- |
| **Input data rows** | **65** | Excluding 1 header row (`order_id,date,city,amount,customer`) |
| **Removed rows (exact full-row duplicates)** | **-5** | Duplicate `order_id`s: `ORD-1000, ORD-1001, ORD-1002, ORD-1003, ORD-1004` (rows 62–66 matched rows 2–6) |
| **Output data rows** | **60** | Reconciled: `65 - 5 = 60` |

## 2. Transformations Applied
- **Date normalization (`date`)**: Standardized all mixed formats (`YYYY/M/D`, `M-D-YYYY`, `YYYY-MM-DD`) to strict ISO-8601 `YYYY-MM-DD` (32 rows reformatted).
- **Amount normalization (`amount`)**: Removed currency symbols (`¥`, `￥`, `$`, etc.) and thousand separators (`,`), formatted all non-empty amounts as plain numbers with 2 decimal places (`0.00`) (36 rows reformatted).
- **City normalization (`city`)**: Trimmed trailing/leading whitespace and standardized casing to Title Case (e.g., `shanghai ` -> `Shanghai`, `HANGZHOU`/`hangzhou` -> `Hangzhou`) (28 rows normalized).
- **Full-row deduplication**: Preserved first occurrence order; removed 5 exact duplicate rows.
- **Encoding & Format**: UTF-8 (no BOM), Unix LF newlines, verified cleanly readable by Python `csv` and `pandas.read_csv()`.

## 3. Empty-Value Handling Policy
- **`amount` empty values (16 rows in output)**: Preserved as empty strings (`""`, parsed as `NaN` by `pandas.read_csv()`). Rows are **not dropped** and **not imputed with `0.00`** so financial totals and order counts remain truthful and auditable.
- **`customer` empty values (8 rows in output)**: Preserved as empty strings (`""`, parsed as `NaN` by `pandas.read_csv()`) rather than fabricating placeholder customer names.
