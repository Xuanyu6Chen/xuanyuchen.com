---
title: '23'
description: ''
pubDate: 2026-12-21
series:
  id: money-and-banking
  order: 23
draft: false
---
This is the note for testing only with random pictures

## When the yield curve flips

In January, a two-year bond pays a higher yield than a ten-year bond. By June, the order has reversed. What changed?

![23 - 1](/images/money-and-banking/23-1.png)
*Figure 1. Six months of simulated yields. The shaded area shows the gap between the two lines.*

### Reading the gap

To compare these two points on the yield curve, subtract the **two-year yield** from the **ten-year yield**.

| Month | 2-year yield | 10-year yield | Spread |
| :--- | ---: | ---: | ---: |
| January | 4.60% | 4.10% | −50 bp |
| April | 4.12% | 4.12% | 0 bp |
| June | 3.80% | 4.30% | +50 bp |

The June calculation in basis points is

$$
(4.30 - 3.80) \times 100 = 50
$$

> The spread rose by 100 basis points. The ten-year yield accounted for only 20 of them.

The other 80 came from the drop in the two-year yield. To see why that matters, try holding the ten-year yield fixed at its January value. Would the lines still cross?

### Try the numbers

```python
def spread_bp(two_year, ten_year):
    return round((ten_year - two_year) * 100)

print(spread_bp(3.80, 4.30))  # 50
print(spread_bp(3.80, 4.10))  # 30
```

### Further reading

1. Start with [[money-and-banking-4-the-behavior-of-interest-rates|what moves interest rates]] and then read [[money-and-banking-5-the-risk-and-term-structure-of-interest-rates|why yields differ across maturities]].
2. Compare the example with [the 10-year minus 2-year Treasury spread on FRED](https://fred.stlouisfed.org/series/T10Y2Y).
3. For a closer look at bond supply and demand, consider what might move short-term yields while long-term yields stay flat.
