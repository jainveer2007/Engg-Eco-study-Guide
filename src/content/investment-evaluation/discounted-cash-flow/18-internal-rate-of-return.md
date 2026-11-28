## Definition of Internal Rate of Return (IRR)

**Internal Rate of Return (IRR)** is a metric used in financial analysis to estimate the profitability (annual yield) of potential investments.

- **Core Definition:** IRR is the **discount rate that makes the Net Present Value (NPV) of all cash flows equal to zero** in a discounted cash flow analysis.
- IRR is *not* the monetary dollar value of a project—it is the **annual percentage return** that equates the present value of future nominal cash inflows to the initial net cash outlay.
- Ideal for capital budgeting comparisons across investment opportunities over time. *(In Excel, ROI is commonly computed using `IRR`.)*

:::warn
**Limitation Note:** IRR does not indicate the return on the initial investment in absolute monetary terms.
:::

---

## How Is NPV Different from IRR?

| Comparison Point | Net Present Value (NPV) | Internal Rate of Return (IRR) |
| --- | --- | --- |
| **Definition** | Difference between PV of cash inflows and PV of cash outflows | Discount rate that equates PV of cash inflows with PV of cash outflows |
| **Output** | Absolute monetary excess of inflows over outflows | Percentage rate representing the breakeven return (`NPV = 0`) |
| **Interpretation** | Measures total wealth/value added (`NPV > 0` accept) | Shows the rate of return where there is neither profit nor loss |

---

## Formula for IRR & Linear Interpolation

$$0 = NPV = \sum_{n=1}^{t} \frac{F_n}{(1 + IRR)^n} - P \qquad (F_0 = P)$$

$$i_* = i_1 + \frac{i_2 - i_1}{y_2 - y_1}(y_* - y_1)$$

Where:
- $i_*$ = interest rate giving $NPV = 0$ ($y_* = 0$)
- $i_1$ = interest rate giving a positive NPV ($y_1 > 0$)
- $i_2$ = interest rate giving a negative NPV ($y_2 < 0$)

---

## IRR vs. XIRR

- **IRR:** Assumes all time periods between cash flows are equal (regular periodic intervals).
- **XIRR:** Provides the flexibility to assign **specific calendar dates** to each individual cash flow, making it much more accurate when cash flows occur at irregular dates.

