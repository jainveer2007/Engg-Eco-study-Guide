## Definition of Net Present Value (NPV)

**Net Present Value (NPV)**—also known as **discounted cash flow valuation**—is the difference between the present value of cash inflows and the present value of cash outflows over a period of time.

Let $F_n = CF_n = A_n$ be the cash inflow in year $n$, and $F_0 = P$ be the initial cash outlay.

### General Formula (Even or Uneven Cash Inflows)

$$NPV = \sum_{n=1}^{t} \frac{F_n}{(1 + i)^n} - \text{Cash Outlay } (F_0 = P)$$

---

## Present Value of Even Cash Inflows (Annuity Derivation)

When annual cash inflow is a constant amount $A$ for $n$ years:

$$P_n = A \left[ \frac{1}{(1 + i)^n} + \frac{1}{(1 + i)^{n-1}} + \dots + \frac{1}{(1 + i)^1} \right]$$

Using the **Geometric Progression Series** $S_n = a + ar + ar^2 + \dots + ar^{n-1} = a\left[\frac{1 - r^n}{1 - r}\right]$, with first term $a = \frac{A}{1 + i}$ and common ratio $r = \frac{1}{1 + i}$:

$$P_n = A \left[ \frac{1 - (1 + i)^{-n}}{i} \right]$$

---

## NPV Decision Criteria

```diagram
{
  "type": "arrows",
  "title": "Three Possible NPV Outcomes",
  "items": [
    { "from": "NPV > 0 (Positive NPV)", "to": "Accept the project", "label": "PV inflows > PV outflows", "highlight": true },
    { "from": "NPV < 0 (Negative NPV)", "to": "Reject the project", "label": "PV inflows < PV outflows" },
    { "from": "NPV = 0 (Zero NPV)", "to": "Accept or Reject", "label": "PV inflows = PV outflows" }
  ]
}
```

- **Positive NPV:** PV of cash inflows exceeds PV of cash outflows—ideal for investment.
- **Negative NPV:** PV of cash inflows is less than PV of cash outflows—should not be accepted.
- **Zero NPV:** PV of cash inflows equals PV of cash outflows—indifferent (may or may not accept).

---

## Effect of Discount Rate

From the investment evaluation notes:
- The **discount rate (`i`)** represents the expected rate of return from an **alternative investment** (opportunity cost of capital).
- **High discount rates** reflect the belief that a large profit can be earned from an alternative investment.
- **Impact on Capital Intensity:** Higher discount rates penalize distant future savings more heavily, making lower-initial-cost alternatives relatively more attractive (for example, at `10%` a high-efficiency furnace saves `$23` over a standard furnace, whereas at `30%` the high-efficiency option has a negative net saving of `-$38`, favoring the lower-upfront-cost standard furnace).

