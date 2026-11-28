## Definition & Purpose of Elasticity of Demand

The Law of Demand tells us *direction* (when price rises, demand falls), whereas **elasticity measures the extent** to which demand changes (e.g., if price rises by 10%, does demand fall by more than 10% or less than 10%?).

**Elasticity of Demand ($E_D$)** is defined as the responsiveness of the quantity demanded of a good to a change in price, income, or price of a related good:

$$E_D = \frac{\%\text{ Change in quantity demanded}}{\%\text{ Change in any one determinant of demand}}$$

```diagram
{
  "type": "bt",
  "title": "Types of Elasticity of Demand",
  "root": {
    "label": "Types of Elasticity of Demand",
    "highlight": true,
    "children": [
      { "label": "Price Elasticity", "sub": "Response to own price" },
      { "label": "Income Elasticity", "sub": "Response to consumer income" },
      { "label": "Cross Elasticity", "sub": "Response to price of related good" }
    ]
  }
}
```

---

## 1. Price Elasticity of Demand ($E_p$)

Price Elasticity of Demand expresses the response of quantity demanded of a commodity to changes in its own price:

$$E_p = \frac{\%\text{ Change in quantity demanded}}{\%\text{ Change in price}} = \frac{\Delta Q}{\Delta P} \times \frac{P}{Q}$$

Where $\Delta Q$ = change in quantity, $\Delta P$ = change in price, $Q$ = original quantity, and $P$ = original price.

### Five Degrees of Price Elasticity

| Degree | Condition | Behavior & Examples |
| --- | --- | --- |
| **1. Perfectly Elastic** | $E = \infty$ | Horizontal demand curve at fixed price ($P = 10$); infinite quantity change for any tiny price shift |
| **2. Perfectly Inelastic** | $E = 0$ | Vertical demand curve ($Q = 100$); quantity demanded stays fixed regardless of price change |
| **3. Unitary Elastic** | $E = 1$ | Percentage change in quantity equals percentage change in price |
| **4. Highly / Relatively Elastic** | $E > 1$ | Slight price increase causes a big fall in demand (e.g., luxury goods, substitutes) |
| **5. Inelastic Demand** | $E < 1$ | Large change in price causes a small change in quantity demanded (e.g., necessity goods) |

```diagram
{
  "type": "dia",
  "title": "Price Elasticity Curves",
  "items": [
    {
      "type": "gr",
      "title": "Perfectly Elastic (E = ∞) vs Perfectly Inelastic (E = 0)",
      "width": 270,
      "height": 190,
      "axes": { "xLabel": "Quantity", "yLabel": "Price", "xMin": 0, "xMax": 200, "yMin": 0, "yMax": 15 },
      "curves": [
        { "label": "E = ∞ (Horizontal)", "color": "ac", "points": [[25, 10], [100, 10], [175, 10]] },
        { "label": "E = 0 (Vertical)", "color": "warn", "points": [[100, 2], [100, 12]] }
      ]
    },
    {
      "type": "gr",
      "title": "Relatively Elastic (e > 1) vs Inelastic (e < 1)",
      "width": 270,
      "height": 190,
      "axes": { "xLabel": "Quantity Demanded", "yLabel": "Price", "xMin": 0, "xMax": 100, "yMin": 0, "yMax": 100 },
      "curves": [
        { "label": "e > 1 (Flatter)", "color": "ac", "points": [[10, 70], [85, 45]] },
        { "label": "e < 1 (Steeper)", "color": "info", "points": [[25, 90], [55, 15]] }
      ]
    }
  ]
}
```

---

## 2. Income Elasticity of Demand ($E_Y$)

The degree of responsiveness of demand for a product to a change in the **income of a consumer**:

$$E_Y = \frac{\%\text{ Change in quantity demanded}}{\%\text{ Change in income of consumer}}$$

| Type | Elasticity Value | Meaning & Good Category |
| --- | --- | --- |
| **Luxury / Superior Goods** | $E > 1$ | Demand increases more than proportionately when income increases |
| **Essential Normal Goods** | $0 < E < 1$ | Necessity good where demand rises less than proportionately with income |
| **Neutral Necessity Goods** | $E = 0$ | Inexpensive necessity goods whose quantity demanded does not change with income |
| **Inferior Goods** | $E < 0$ | Demand decreases as income increases (e.g., low-quality clothing, cheap local transport) |
| **Semi-Luxury Goods** | $E = 1$ | Demand changes in the exact same proportion as income |

---

## 3. Cross Elasticity of Demand ($E_c$)

A change in the price of one article causes a change in demand for another article:

$$E_c = \frac{\text{Proportionate change in purchase of commodity } X}{\text{Proportionate change in price of commodity } Y}$$

1. **$E_c > 0$ — Substitute Goods:** Price rise in $Y$ increases demand for $X$ (e.g., **Pepsi and Coke**).
2. **$E_c < 0$ — Complementary Goods:** Used together; price rise in $Y$ reduces demand for $X$ (e.g., **mobile phone and charger**).
3. **$E_c = 0$ — Unrelated Goods:** Price change in $Y$ has no effect on $X$ (e.g., **rice and mobile phones**).
