## Worked Numerical Problems on Net Present Value (NPV)

### Problem 1: Multi-Year Cash Flow + Terminal Payment
A project requires an initial investment of **`$2,000`** and generates **`$100/year` for 3 years** plus **`$2,500` in the third year**. Target rate of return is **`10%` per annum**.

```text
Cash outlay (F_0 = P) = $2,000,   i = 10% (0.10)
F_1 = $100,   F_2 = $100,   F_3 = $100 + $2,500

Year 1 PV = $100  / (1.10)^1 = $90.91
Year 2 PV = $100  / (1.10)^2 = $82.64
Year 3 PV = $100  / (1.10)^3 = $75.13
Final  PV = $2500 / (1.10)^3 = $1,878.29

NPV = $90.91 + $82.64 + $75.13 + $1,878.29 - $2,000 = $126.97
```

Since `NPV = $126.97 > 0`, **Accept the project**.

---

### Problem 2: ABC Inc. Project Selection (Project A vs. Project B)
ABC Inc. evaluates two 4-year projects, each with **`$10,000` initial investment** and **`10%` cost of capital**:

| Year | Project A Cash Flow | Project A PV (`10%`) | Project B Cash Flow | Project B PV (`10%`) |
| --- | --- | --- | --- | --- |
| 1 | `$5,000` | `$4,545.45` | `$1,000` | `$909.09` |
| 2 | `$4,000` | `$3,305.78` | `$3,000` | `$2,479.33` |
| 3 | `$3,000` | `$2,253.94` | `$4,000` | `$3,053.43` |
| 4 | `$1,000` | `$683.01` | `$6,750` | `$4,610.34` |
| **Total PV** | — | **`$10,780.18`** | — | **`$11,052.19`** |
| **NPV (`PV - $10,000`)** | — | **`$780.18`** | — | **`$1,052.19`** |

**Decision:** Since `NPV_B ($1,052.19) > NPV_A ($780.18)`, **Accept Project B**.

---

### Problem 3: Standard vs. High-Efficiency Furnace (Discount Rate Sensitivity)
A standard-efficiency furnace costs **`$100`** and consumes **`$40/year`** in fuel over a 10-year lifetime. A high-efficiency furnace costs **`$200`** and consumes **`$20/year`** in fuel over 10 years. Compare at **`10%`** and **`30%`** interest rates.

```text
At i = 10%:
  P_SC = $100 + $40 * [ (1 - (1 + 0.10)^(-10)) / 0.10 ] = $346
  P_HC = $200 + $20 * [ (1 - (1 + 0.10)^(-10)) / 0.10 ] = $323
  Net Present Saving (High vs. Standard) = $346 - $323 = $23
  (Or directly: -$100 + $20 * [(1 - 1.10^(-10)) / 0.10] = $23) -> High-efficiency is better.

At i = 30%:
  P_high saving = -$100 + $20 * [ (1 - (1 + 0.30)^(-10)) / 0.30 ] = -$38
  -> At a high discount rate (30%), the standard furnace with lower initial cost is better.
```

---

### Problem 4: Payback Period vs. NPV Comparison
Compare Project A and Project B at a **`10%` discount rate**:

| Year | Project A (`$`) | Project B (`$`) |
| --- | --- | --- |
| 0 | `-1,200` | `-1,200` |
| 1 | `400` | `400` |
| 2 | `400` | `400` |
| 3 | `400` | `350` |
| 4 | `200` | `800` |
| 5 | `200` | `800` |

```text
Payback Period:
  Project A = 3 years   (400 + 400 + 400 = 1200)
  Project B = 3 + (50 / 800) = 3.0625 years

NPV at 10%:
  NPV_A = -1200 + 400/1.1 + 400/1.1^2 + 400/1.1^3 + 200/1.1^4 + 200/1.1^5 = $55
  NPV_B = -1200 + 400/1.1 + 400/1.1^2 + 350/1.1^3 + 800/1.1^4 + 800/1.1^5 = $800.32
```

Notice that while Project A has a slightly shorter payback (`3` vs `3.0625` years), Project B delivers vastly superior NPV (`$800.32` vs `$55`).

---

### Problem 5: Real Estate Investment (Annuity Formula)
Land purchase = **`Rs. 2,00,000`**, cash inflow = **`Rs. 30,000/year`** for **8 years**, cost of capital = **`12%`**.

```text
P_n = 30,000 * [ (1 - (1 + 0.12)^(-8)) / 0.12 ] = Rs. 1,49,029
NPV = -2,00,000 + 1,49,029 = -50,970 Rs
```

Since `NPV < 0`, **the project is not financially viable**.

---

### Problem 6: Five-Year Equal Cash Flow Project
Initial investment = **`Rs. 1,50,000`**, annual cash flow = **`Rs. 50,000/year`** for **5 years**, discount rate = **`10%`**.

```text
PV of Inflows = 50,000/1.1^1 + 50,000/1.1^2 + 50,000/1.1^3 + 50,000/1.1^4 + 50,000/1.1^5
              = 1,89,539.34
NPV = 1,89,539.34 - 1,50,000 = Rs. 39,540
```

