## Solved Numerical Problems on Internal Rate of Return (IRR)

### Problem 1: Milling Machine Acceptability & Linear Interpolation

The cash flows associated with a milling machine are `F_0 = -$50,000` and `F_j = $15,000` for `j = 1, ..., 5` years. Determine the economic acceptability of this machine at interest rates of **(a) 10%**, **(b) 15%**, and **(c) 20%** per year (compounded annually), and find the **IRR**.

#### Solution

Using the annuity present worth factor `[1 - (1 + i)^(-5)] / i`:

- **(a) At `i = 10%`:**
  `NPV = -$50,000 + $15,000 × (3.7908) = $6,861.80` → *Economically acceptable investment*
- **(b) At `i = 15%`:**
  `NPV = -$50,000 + $15,000 × (3.3522) = $282.33` → *Barely acceptable*
- **(c) At `i = 20%`:**
  `NPV = -$50,000 + $15,000 × (2.9906) = -$5,140.82` → *Not economically justifiable*

Since NPV crosses zero between `15%` and `20%`, apply linear interpolation:

| `i (%)` | `NPV ($)` |
| --- | --- |
| `15` | `282.33` |
| `i*` | `0` |
| `20` | `-5,140.82` |

```text
i* = 15% + [ (0 - 282.33) / (-5140.82 - 282.33) ] * (20% - 15%)
i* = 15% + (282.33 / 5423.15) * 5%
i* = 15.26%
```

Therefore, the **IRR of the milling machine is `15.26%`**.

---

### Problem 2: New Equipment with Salvage Value (Handwritten Notes)

A company is deciding whether to purchase new equipment that costs **`$500,000`**. Management estimates the productive life to be **4 years**, generating **`$160,000`** in additional annual profit. In the **5th year**, the company plans to sell the equipment for a salvage value of **`$50,000`**. Calculate the IRR.

```text
Setting NPV = 0:
0 = -500,000
    + 160,000 / (1 + IRR)^1
    + 160,000 / (1 + IRR)^2
    + 160,000 / (1 + IRR)^3
    + 160,000 / (1 + IRR)^4
    +  50,000 / (1 + IRR)^5

Solving for IRR yields:
IRR = 13.27%
```

