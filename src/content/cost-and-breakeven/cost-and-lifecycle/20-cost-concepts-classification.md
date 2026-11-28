## Concepts of Cost

**Cost** is the amount of resource given up in exchange for some goods or services. The resources given up are money or money's equivalent expressed in monetary units.

- **Direct Costs (Traceable Costs):** Easily traceable to a product, costing unit, cost center, or specific activity (e.g., cost of wood for making furniture).
- **Indirect Costs (Common Costs):** Difficult to trace to a single product because they are common to several products (e.g., salary of a factory manager).

---

## Elements of Cost Hierarchy

```diagram
{
  "type": "bt",
  "title": "Elements of Cost & Overhead Breakdown",
  "caption": "Direct elements combine into Prime Cost; Indirect elements form Overheads.",
  "levels": [
    [
      { "id": "root", "label": "Elements of Cost", "highlight": true }
    ],
    [
      { "id": "mat", "label": "Material" },
      { "id": "lab", "label": "Labour" },
      { "id": "oth", "label": "Other Expenses" }
    ],
    [
      { "id": "prime", "label": "Prime Cost", "sub": "Direct Material + Direct Labour + Direct Expenses", "highlight": true },
      { "id": "ovh", "label": "Overheads", "sub": "Indirect Material + Indirect Labour + Indirect Expenses" }
    ],
    [
      { "id": "prod", "label": "Production / Mfg Overheads" },
      { "id": "adm", "label": "Administration Overheads" },
      { "id": "sell", "label": "Selling Overheads" },
      { "id": "dist", "label": "Distribution Overheads" }
    ]
  ],
  "edges": [
    { "from": "root", "to": "mat" },
    { "from": "root", "to": "lab" },
    { "from": "root", "to": "oth" },
    { "from": "mat", "to": "prime", "label": "Direct" },
    { "from": "lab", "to": "prime", "label": "Direct" },
    { "from": "oth", "to": "prime", "label": "Direct" },
    { "from": "mat", "to": "ovh", "label": "Indirect" },
    { "from": "lab", "to": "ovh", "label": "Indirect" },
    { "from": "oth", "to": "ovh", "label": "Indirect" },
    { "from": "ovh", "to": "prod" },
    { "from": "ovh", "to": "adm" },
    { "from": "ovh", "to": "sell" },
    { "from": "ovh", "to": "dist" }
  ]
}
```

### Manufacturing vs. Non-Manufacturing Costs

1. **Manufacturing Cost**
   - *Direct material cost:* Input material cost incurred directly in manufacturing goods/services.
   - *Direct labor cost:* Input labor cost incurred in manufacturing goods/services.
   - *Manufacturing overheads:* Other input costs incurred in manufacturing (electricity cost, depreciation cost of machines, etc.).
2. **Non-Manufacturing Cost**
   - *Marketing and advertising costs:* Input cost incurred in promoting manufactured goods/services.
   - *Administrative expenses:* Input cost incurred in salaries at different levels, meetings, etc.
   - *Non-manufacturing overheads:* Other input costs incurred in non-manufacturing works (electricity, depreciation of other assets, etc.).

---

## Classification of Cost

- **Manufacturing cost / Non-manufacturing cost**
- **Period cost:** Expenses, depreciation
- **Fixed cost:** Remains constant and does not depend upon the units produced
- **Variable cost:** Varies with quantity produced
- **Fixed cost per unit:** Is a *variable* value (decreases as output increases)
- **Variable cost per unit:** Is a *fixed* value
- **Mixed cost:** Contains both fixed (`F`) and variable (`V`) components
- **Sunk cost:** Cost incurred in the past that cannot be recovered; does not affect future decision-making

---

## Other Costs & Revenues

### Marginal Cost & Marginal Revenue
- **Marginal Cost:** Cost of producing an additional unit of a product.  
  *Example:* If producing 20 units costs `Rs. 10,000` and 21 units cost `Rs. 10,045`, the marginal cost of the 21st unit is **`Rs. 45`**.
- **Marginal Revenue:** Incremental revenue from selling an additional unit.  
  *Example:* If selling 20 units yields `Rs. 15,000` and 21 units yield `Rs. 15,085`, the marginal revenue of the 21st unit is **`Rs. 85`**.

### Sunk Cost
Past cost of an equipment or asset. If equipment purchased 3 years ago for `Rs. 1,00,000` is considered for replacement, its present value for analysis is its **present market value**, not `Rs. 1,00,000`. Past purchase cost is a sunk cost and must not enter future analysis.

### Opportunity Cost
When alternative `X` is chosen over competing alternative `Y`, the return foregone by not investing in `Y` is the opportunity cost of `X`.  
*Example:* A person invests `Rs. 50,000` in shares and earns `Rs. 7,500` in a year. A bank fixed deposit at `18%` would have paid `Rs. 9,000`. The foregone excess return of **`Rs. 1,500`** is the opportunity cost of investing in shares.

---

## Completed Cost Schedule

| Output (`Q`) | `TFC` | `TVC` | `TC` | `AFC` | `AVC` | `AC` | `MC` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 1000 | 0 | 1000 | — | 0 | — | — |
| 10 | 1000 | 400 | 1400 | 100 | 40 | 140 | 40 |
| 20 | 1000 | 700 | 1700 | 50 | 35 | 85 | 30 |
| 30 | 1000 | 930 | 1930 | 33.3 | 31 | 64.33 | 23 |
| 40 | 1000 | 1100 | 2100 | 25 | 27.5 | 52.5 | 17 |
| 50 | 1000 | 1400 | 2400 | 20 | 28 | 48 | 30 |
| 60 | 1000 | 1900 | 2900 | 16.67 | 31.67 | 48.44 | 50 |
| 70 | 1000 | 2500 | 3500 | 14.28 | 35.7 | 49.9 | 60 |

