## Understanding Risk in Engineering Economics

**Risk** refers to the uncertainty and variability associated with the outcomes of engineering projects, investments, or decisions—including the possibility of not achieving expected results, leading to financial losses or project failure.

### Six Types of Risk
1. **Business Risk:** Inherent uncertainty in market and industry conditions (economic fluctuations, demand shifts, competitive pressures).
2. **Technical Risk:** Unexpected design flaws, technological obsolescence, or equipment failures causing cost overruns or delays.
3. **Operational Risk:** Day-to-day operational disruptions (labor strikes, supply chain disruptions, regulatory changes).
4. **Financial Risk:** Impact of market fluctuations on project financing, interest rates, and currency exchange rates.
5. **Political and Regulatory Risk:** Policy shifts, new regulations, or political instability—especially in energy, infrastructure, and construction.
6. **Environmental and Social Risk:** Scrutiny of environmental/social impact; failure to address concerns can trigger reputational damage, legal liabilities, or cancellation.

### Assessing, Managing & Controlling Risk

| Stage | Techniques & Strategies |
| --- | --- |
| **Assessing Risk** | **Probability & Impact** (quantitative Monte Carlo simulations or qualitative expert judgment); **Sensitivity Analysis** (varying cost or revenue assumptions); **Risk Registers** (tracking probability & impact ratings across lifecycle) |
| **Managing Risk** | **Risk Mitigation** (design improvements, diversification, contingency planning); **Risk Transfer** (contracts, insurance, subcontractors); **Risk Financing** (financial reserves & contingency budgets); **Risk Acceptance** (when probability/impact are low and mitigation cost exceeds potential loss) |
| **Monitoring & Controlling** | **Continuous Monitoring** (regular reviews and plan updates throughout lifecycle); **Risk Reporting** (transparent communication to stakeholders) |

---

## Decision-Making Under Risk

### (a) Expected Value Analysis
Selects the option with the highest probability-weighted expected value.  
*Example:* A new product line has a `90%` chance of moderate demand (`Rs. 50,000` profit) and a `10%` chance of low demand (`Rs. 10,000` profit):

```text
Expected Value = (0.90 × Rs. 50,000) + (0.10 × Rs. 10,000)
               = Rs. 45,000 + Rs. 1,000 = Rs. 46,000/-
```

### (b) Decision Trees
Graphical representations incorporating decision points, chance events, probabilities, and monetary outcomes.

```diagram
{
  "type": "bt",
  "title": "Decision Tree Analysis Example — ABC Ltd. (Premium Skin Care Products)",
  "levels": [
    [
      { "id": "root", "label": "ABC Ltd. Decision Node", "highlight": true }
    ],
    [
      { "id": "exp", "label": "Expansion of Business Unit" },
      { "id": "gel", "label": "New Product Line of Shower Gel", "highlight": true },
      { "id": "nothing", "label": "Do Nothing" }
    ],
    [
      { "id": "exp_p", "label": "Profit = ₹25,00,000", "sub": "40% Increase in Market Share" },
      { "id": "exp_l", "label": "Loss = -₹8,00,000", "sub": "60% Threat from Competitors" },
      { "id": "gel_p", "label": "Profit = ₹18,00,000", "sub": "50% Chances of Success", "highlight": true },
      { "id": "gel_l", "label": "Loss = -₹6,00,000", "sub": "50% Chances of Failure" },
      { "id": "no_p", "label": "Profit = ₹10,00,000", "sub": "40% Increase in Market Share" },
      { "id": "no_l", "label": "Loss = -₹4,00,000", "sub": "60% Threat from Competitors" }
    ]
  ],
  "edges": [
    { "from": "root", "to": "exp" },
    { "from": "root", "to": "gel" },
    { "from": "root", "to": "nothing" },
    { "from": "exp", "to": "exp_p", "label": "40%" },
    { "from": "exp", "to": "exp_l", "label": "60%" },
    { "from": "gel", "to": "gel_p", "label": "50%" },
    { "from": "gel", "to": "gel_l", "label": "50%" },
    { "from": "nothing", "to": "no_p", "label": "40%" },
    { "from": "nothing", "to": "no_l", "label": "60%" }
  ]
}
```

### (c) Real Options Analysis
Extends decision-making to value managerial flexibility as market uncertainty unfolds:
- **Option to Expand:** Scale up production and marketing if product demand proves successful.
- **Option to Abandon:** Abandon the project if demand is lower than expected, saving remaining investment costs.

---

## Risk vs. Returns

- **Returns:** Financial gains generated from a project (revenues, cost savings, efficiency gains), evaluated via **NPV**, **IRR**, **ROI**, and **Payback Period**.
- **Risk–Return Relationship:** Generally **positively correlated**—higher potential returns typically carry a greater risk of financial loss or failure.
- **Balancing Risk and Return:** Depends on the organization's risk tolerance, financial constraints, and strategic objectives.

### Case Example: Renewable Energy Investment

| Dimension | Option A: Solar Power Plant | Option B: Experimental Tidal Energy |
| --- | --- | --- |
| **Technology** | Well-established PV panels, proven track record | Untested large-scale cutting-edge technology, limited data |
| **Upfront Cost** | Moderate upfront cost | Significantly higher upfront investment |
| **Expected Return** | Predictable, moderate returns from consistent sunlight | Potentially high, game-changing returns if successful |
| **Risk Level** | **Low** | **High** (performance uncertainty, regulatory & marine challenges) |
| **Best Fit** | Firms prioritizing stability, lower risk, and quicker ROI | Firms with high risk tolerance, long horizon, and capacity to absorb losses |

---

## Worked Numerical Problems on Risk & Sensitivity

### Problem 1: NPV & Risk Assessment (Project A vs. Project B)
Compare **Project A** (conventional manufacturing, moderate risk) and **Project B** (innovative technology, higher risk) at a **`10%` discount rate**:

| Cash Flow | Project A | Project B |
| --- | --- | --- |
| Initial Investment | `5,00,000` | `7,50,000` |
| Year 1 | `1,50,000` | `1,00,000` |
| Year 2 | `2,00,000` | `3,00,000` |
| Year 3 | `2,50,000` | `5,00,000` |
| Year 4 | `3,00,000` | `7,00,000` |

```text
NPV_A = -500,000 + 150,000/1.10 + 200,000/1.10^2 + 250,000/1.10^3 + 300,000/1.10^4
      ≈ 139,917.35

NPV_B = -750,000 + 100,000/1.10 + 300,000/1.10^2 + 500,000/1.10^3 + 700,000/1.10^4
      ≈ 147,230.99
```

**Risk Assessment:** Project A has a lower initial investment and more predictable cash flows (lower-risk). Project B has a higher initial outlay and larger cash flow variability—it could yield a negative NPV if projected cash flows fail to materialize (higher-risk).

---

### Problem 2: Sensitivity Analysis Across Discount Rates
An engineering project requires an initial investment of **`10,00,000`** with expected cash flows of **`3,00,000/year` for 5 years** (baseline discount rate `12%`). Evaluate NPV at **`r = 10%`**, **`12%`**, and **`14%`**:

```text
NPV (r = 10%) = -10,00,000 + Sum_{t=1..5} 300,000 / (1.10)^t ≈  89,319.47
NPV (r = 12%) = -10,00,000 + Sum_{t=1..5} 300,000 / (1.12)^t ≈  44,516.53
NPV (r = 14%) = -10,00,000 + Sum_{t=1..5} 300,000 / (1.14)^t ≈  -2,526.62
```

:::key
**Sensitivity Conclusion:** At `12%` the project has a positive NPV (`44,516.53`) and is viable, but raising the discount rate to `14%` turns NPV negative (`-2,526.62`), demonstrating that project profitability is highly sensitive to the discount rate.
:::

