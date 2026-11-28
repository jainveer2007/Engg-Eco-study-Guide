## Determinants of Demand by a Consumer

The demand for a commodity depends on four primary individual factors:

### 1. Price of the Commodity (Law of Demand)
Normally, the higher the price of a commodity, the lower the quantity demanded (**P ↑ ⇒ QD ↓** and **P ↓ ⇒ QD ↑**).

| Price Per CD | # of CDs Demanded |
| --- | --- |
| $1 | 300 |
| $2 | 162 |
| $3 | 94 |
| $4 | 58 |
| $5 | 37 |
| $6 | 25 |
| $10 | 18 |
| $15 | 13 |
| $20 | 10 |

```diagram
{
  "type": "arrows",
  "title": "Law of Demand Direction",
  "items": [
    { "from": "Price (P) ↑", "to": "Quantity Demanded (QD) ↓", "label": "Inverse movement", "highlight": true },
    { "from": "Price (P) ↓", "to": "Quantity Demanded (QD) ↑", "label": "Inverse movement" }
  ]
}
```

### 2. Size of Consumer's / Buyer's Income
- **Normal Good:** An increase in income leads to an increase in quantity demanded.
- **Inferior Good:** An increase in income leads to a fall in quantity demanded.

### 3. Prices of Other Related Commodities
- **Complementary Goods:** Consumed together with the commodity (e.g., Blu-ray player & disc, digital camera & SD memory card).
- **Substitutes:** Can be used in place of the commodity (e.g., Pepsi & Coca-Cola, Starbucks & Folgers, hand saw & chainsaw, blueberries & raspberries).

### 4. Taste of the Consumers
If a consumer develops a taste for a commodity, demand rises at any given price; if taste shifts against it (including seasonal preferences), demand falls.

---

## Demand Function & Ceteris Paribus

$$D_x = f(P_x, P_y, P_z, M, T)$$

Where:
- **$D_x$:** quantity demanded of commodity $X$
- **$P_x$:** price of commodity $X$
- **$P_y$:** price of substitute commodity
- **$P_z$:** price of complementary good
- **$M$:** consumer income
- **$T$:** taste of the consumer

Because varying all factors simultaneously is complex, we normally allow **only one factor to change** while assuming all other factors remain unchanged (*ceteris paribus*).

---

## Determinants of Market Demand

Market demand depends on all individual determinants plus two additional factors:

1. **Size of the Population:** All other factors unchanged, a larger population increases demand for a commodity.
2. **Income Distribution:** Different income groups have distinct preferences. A larger share of national income going to the rich raises demand for **luxury goods**, whereas a higher income share for the poor increases demand for **wage goods**.

---

## Change in Quantity Demanded vs. Change in Demand

- **Change in Quantity Demanded (Expansion & Contraction):** Occurs when demand changes due to a change in the commodity's **own price**, shown as movement along the same demand curve (`a → b` contraction, `a → c` expansion).
- **Change in Demand (Increase & Decrease):** Occurs when factors *other than own price* change, shifting the entire demand curve **rightward** (`D → D'`, increase in demand) or **leftward** (`D → D''`, decrease in demand).

```diagram
{
  "type": "dia",
  "title": "Movement Along Curve vs. Shift of Demand Curve",
  "items": [
    {
      "type": "gr",
      "title": "Change in Quantity Demanded",
      "width": 270,
      "height": 200,
      "axes": { "xLabel": "Quantity Demanded", "yLabel": "Price", "xMin": 0, "xMax": 12, "yMin": 0, "yMax": 12 },
      "curves": [
        { "label": "D", "color": "ac", "points": [[2, 10], [5, 7], [8, 4], [10, 2]] }
      ],
      "markers": [
        { "x": 3, "y": 9, "label": "b (Contraction)" },
        { "x": 5, "y": 7, "label": "a" },
        { "x": 8, "y": 4, "label": "c (Expansion)" }
      ]
    },
    {
      "type": "gr",
      "title": "Change in Demand (Curve Shifts)",
      "width": 270,
      "height": 200,
      "axes": { "xLabel": "Quantity", "yLabel": "Price", "xMin": 0, "xMax": 12, "yMin": 0, "yMax": 12 },
      "curves": [
        { "label": "D'' (Decrease)", "color": "warn", "dashed": true, "points": [[1, 8], [6, 2]] },
        { "label": "D (Initial)", "color": "ac", "points": [[2, 10], [8, 2]] },
        { "label": "D' (Increase)", "color": "info", "dashed": true, "points": [[4, 11], [10, 3]] }
      ]
    }
  ]
}
```

---

## Determinants of Supply & Supply Schedule

1. **Price of the commodity supplied:** Most immediate determinant; higher prices cover costs and incentivize larger supply.
2. **Prices of factors of production (cost of production):** Higher input prices reduce profit margins and discourage supply.
3. **Prices of other goods:** Rising prices of competing goods make them more attractive to produce, reducing supply of the unchanged-price good.
4. **The state of technology:** Improved production methods lower costs and increase output.
5. **Goals of the producer:** Production objectives directly influence supply decisions.

| Price per Pen (Rs.) | Quantity Supplied (Thousand / Month) |
| --- | --- |
| 2 | 25 |
| 3 | 40 |
| 4 | 50 |
| 5 | 60 |
| 6 | 70 |

```diagram
{
  "type": "gr",
  "title": "Upward-Sloping Supply Curve (Pens)",
  "width": 340,
  "height": 200,
  "axes": { "xLabel": "Quantity (Thousands/Month)", "yLabel": "Price (Rs.)", "xMin": 0, "xMax": 80, "yMin": 0, "yMax": 8 },
  "curves": [
    { "label": "Supply (S)", "color": "ac", "points": [[25, 2], [40, 3], [50, 4], [60, 5], [70, 6]] }
  ],
  "markers": [
    { "x": 25, "y": 2, "label": "a" },
    { "x": 40, "y": 3, "label": "b" },
    { "x": 50, "y": 4, "label": "c" },
    { "x": 60, "y": 5, "label": "d" },
    { "x": 70, "y": 6, "label": "e" }
  ]
}
```
