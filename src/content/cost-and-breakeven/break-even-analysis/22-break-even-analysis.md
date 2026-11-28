## Break-Even (Cost–Volume–Profit) Analysis

Categorizing costs into **variable** and **fixed** elements and analyzing their relationship with sales and profits is known as **Break-Even Analysis** or **Cost–Volume–Profit (CVP) Analysis**.

- **Break-Even Point (BEP):** The activity level at which all relevant costs are recovered and total sales/revenues **exactly equal total expenses**—a **no-profit, no-loss** (no-gain) situation.
- Production quantity **less than BEP** (`Q < Q*`): Total cost exceeds total revenue → **Loss**.
- Production quantity **more than BEP** (`Q > Q*`): Total revenue exceeds total cost → **Profit**.

```diagram
{
  "type": "gr",
  "title": "Break-Even Chart (Cost, Revenue & Output)",
  "caption": "Intersection of Total Revenue (OD) and Total Cost (AC) defines the Break-Even Quantity N*.",
  "width": 360,
  "height": 220,
  "axes": { "xLabel": "No. of Units (N)", "yLabel": "Cost or Income", "xMin": 0, "xMax": 100, "yMin": 0, "yMax": 100 },
  "curves": [
    { "label": "Fixed Cost (F)", "color": "warn", "points": [[0, 30], [90, 30]] },
    { "label": "Variable Cost (V*N)", "color": "info", "dashed": true, "points": [[0, 0], [90, 45]] },
    { "label": "Total Cost (F + V*N)", "color": "mu", "points": [[0, 30], [90, 75]] },
    { "label": "Sales / Income (S*N)", "color": "ac", "points": [[0, 0], [90, 90]] }
  ],
  "markers": [
    { "x": 60, "y": 60, "label": "BEP (N*)" }
  ]
}
```

---

## Mathematical Derivation of Break-Even Quantity ($N^*$)

Let:
- $F$ = Fixed cost (line $OA$ / $AF$)
- $V$ = Variable cost per unit (slope of line $OC$)
- $S$ = Selling price per unit (slope of line $OD$)
- $N$ = Number of units produced during the year
- $I$ = Income ($I = S \times N$)

$$\text{Total Cost } (TC) = F + V \cdot N$$
$$\text{Profit } (P) = I - TC = S \cdot N - (F + V \cdot N) = -F + (S - V)N$$

Where $(S - V)$ is the **marginal contribution** per unit. Setting $P = 0$ ($I = TC$) at the break-even point yields:

$$N^* = \frac{F}{S - V}$$

---

## Sensitivity: Effect of Fixed Cost ($F$) & Variable Cost ($V$)

### Effect of Fixed Cost ($F$)
Keeping variable cost per unit $V$ constant, $(S - V)$ (the slope) remains unchanged:
- If **$F$ is decreased**, $N^*$ becomes smaller—break-even is reached earlier with fewer units sold.
- If **$F$ is increased**, $N^*$ shifts to the right—more units must be sold to break even.

### Effect of Variable Cost ($V$)
Keeping fixed cost $F$ constant, changing $V$ changes the marginal contribution $(S - V)$:
- If **$V$ is increased**, marginal contribution $(S - V)$ decreases (flatter slope) and $N^*$ shifts to the **right** (more units required to break even).
- If **$V$ is decreased**, marginal contribution $(S - V)$ increases (steeper slope) and $N^*$ shifts to the **left** (fewer units required to break even).

---

## Profit–Volume (P/V) Ratio

The ratio or percentage of contribution margin to sales is known as the **P/V Ratio** (also called marginal income ratio, contribution-to-sales ratio, or variable profit ratio):

$$\text{P/V Ratio} = \frac{\text{Marginal Contribution}}{\text{Sales}} = \frac{\text{Sales Value} - \text{Variable Cost}}{\text{Sales}} = \frac{S - V}{S} = 1 - \frac{V}{S} = \frac{\text{Fixed Cost} + \text{Profit}}{\text{Sales}}$$

---

## Margin of Safety (M.S.)

**Margin of Safety** is the difference between **actual sales** and **sales at break-even point**. Sales beyond break-even volume generate profit.

$$\text{Margin of Safety} = \text{Total Sales} - \text{Break-Even Sales} = \frac{\text{Profit}}{\text{P/V Ratio}}$$

### Interpretation & Five Ways to Improve Margin of Safety
- A **low M.S.** indicates high fixed overheads (requiring high activity just to absorb fixed costs), making any drop in sales risky.
- A **high M.S.** shows BEP lies well below actual sales, providing a cushion if sales decline.

Margin of safety may be improved by:
1. Lowering fixed costs.
2. Lowering variable costs to improve marginal contribution.
3. Increasing volume of sales (if unused capacity exists).
4. Increasing the selling price (if market conditions permit).
5. Changing the product mix to improve contribution.

