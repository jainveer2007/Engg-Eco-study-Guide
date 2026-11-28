## Course Context & Syllabus Overview

**MEE2003 — Engineering Economics** (B.Tech., All Engineering Branches, Credits: `3 0 0 3`) equips engineering students to evaluate costs, revenues, financial viability, budgeting, and risk when defending or rejecting engineering proposals.

| Assessment Component | Description | Maximum Marks |
| --- | --- | --- |
| Internal Assessment (Summative) | Mid-Term Examination | 30 |
| Internal Assessment (Summative) | Class Work Sessional (CWS): Quiz, Assignment, Activity | 30 |
| End-Term Exam (Summative) | End-Term Examination | 40 |
| **Total** | *(Minimum 75% attendance required for End-Term eligibility)* | **100** |

:::note
**Prescribed Textbooks & References**
- **T1:** R. Panneerselvam, *Engineering Economics*, Prentice Hall of India.
- **T2:** J.L. Riggs, D.D. Bedworth, and S.U. Randhawa, *Engineering Economics*, McGraw Hill Education.
- **T3:** P.L. Mehta, *Managerial Economics*, Sultan Chand & Sons.
- **R1:** E.L. Grant, W.G. Ireson, and R.S. Leavenworth, *Principles of Engineering Economic Analysis*, John Wiley.
- **R2:** G.J. Thuesen, W.J. Fabrycky, and H.G. Thuesen, *Engineering Economy*, Prentice Hall of India.
- **R3:** L. Blank and A. Tarquin, *Engineering Economy*, McGraw Hill Education.
:::

---

## Economics vs. Engineering Economics (Case Studies)

### Case 1: Renewable Energy Project (100 MW Solar Energy Farm)

A company plans to invest in a solar energy farm capable of generating **100 MW** of electricity to supply power to nearby communities.

- **Economics Perspective:** Evaluates the overall impact on society (direct and indirect effects), including job creation, reduction of carbon emissions, sustainable development, market demand, effects on electricity prices, and potential externalities.
- **Engineering Economics Perspective:** Focuses on financial feasibility—determining initial investment cost, operating expenses, expected revenue from electricity sales, and financial metrics such as **NPV**, **IRR**, and **Payback Period**.

### Case 2: Transportation Infrastructure Development (High-Speed Rail)

A government is considering constructing a high-speed rail network connecting major cities.

- **Economics Perspective:** Assesses reduced travel time, increased connectivity, regional economic development, income distribution, employment opportunities, and negative externalities such as environmental impacts and community displacement.
- **Engineering Economics Perspective:** Estimates construction and maintenance costs, projects ticket-sale revenues, determines the project's economic life, and computes financial metrics for profitability.

:::key
Economics provides the broader view of societal and environmental implications, whereas Engineering Economics emphasizes the financial feasibility and profitability of an investment. Integrating both yields well-informed decisions.
:::

---

## Definitions of Economics & The Economic Problem

- **Wants:** Human needs.
- **Scarcity:** When wants exceed the resources available to satisfy them, scarcity arises. Scarcity is an extensive economic problem; faced with scarcity, people must make choices.
- **Economics:** The study of choices people make to cope with scarcity; it deals with the allocation of scarce resources among alternative uses to satisfy human wants.

```diagram
{
  "type": "row",
  "title": "Fig. 1: The Economic Problem",
  "caption": "Scarcity forces individuals and societies to make allocation choices.",
  "items": [
    { "label": "Unlimited Wants", "sub": "For goods and services" },
    { "label": "Scarce Resources", "sub": "Limited possibilities of producing goods & services", "highlight": true },
    { "label": "Choice", "sub": "Allocation of resources among goods & services for maximum satisfaction" }
  ]
}
```

---

## Basic Economic Problems & Production Possibilities Curve (PPC)

Every economy must resolve three fundamental problems:

1. **What commodities are being produced and in what quantities?** *(What to produce?)* → **Resource Allocation**
2. **By what methods are these commodities produced?** *(How to produce?)* → **Labour Intensive vs. Capital Intensive**
3. **How is society's output of goods and services divided among its members?** *(For whom to produce?)* → **Distribution of Income**

### Production Possibilities Curve (PPC / PPF) of a Country

The Production Possibilities Frontier (PPF) illustrates alternative combinations of two goods (e.g., **Quantity of Guns** vs. **No. of Roads Built**) achievable with given resources and technology:

- Points **C** `(0, 9)`, **D** `(80, 8)` *(note: on/near frontier)*, **B** `(100, 5)`, and **A** `(120, 0)` represent production combinations; **E** `(30, 4)` lies inside the frontier (underutilized resources).

```diagram
{
  "type": "dia",
  "title": "Production Possibilities Curve & Growth Shifts",
  "caption": "Outward shifts reflect increased resources or improved technology; inward shifts reflect resource loss or technological degradation.",
  "items": [
    {
      "type": "gr",
      "title": "Country PPF (Guns vs. Roads)",
      "width": 320,
      "height": 220,
      "axes": {
        "xLabel": "No. of Roads Built",
        "yLabel": "Quantity of Guns",
        "xMin": 0,
        "xMax": 130,
        "yMin": 0,
        "yMax": 10
      },
      "curves": [
        {
          "label": "PPF",
          "color": "ac",
          "points": [[0, 9], [60, 7.6], [100, 5], [115, 2.5], [120, 0]]
        }
      ],
      "markers": [
        { "x": 0, "y": 9, "label": "C" },
        { "x": 100, "y": 5, "label": "B" },
        { "x": 120, "y": 0, "label": "A" },
        { "x": 30, "y": 4, "label": "E (Inside)", "color": "warn" }
      ]
    },
    {
      "type": "mx",
      "title": "Drivers of PPF Shift",
      "headers": ["Factor Change", "Outward Shift (High Growth)", "Inward Shift (Low Growth)"],
      "rows": [
        ["Resources", "Increase in available resources", "Decrease in available resources"],
        ["Technology", "Improvement in technology", "Degradation in technology"],
        ["Investment", "High investment → High growth", "Low investment → Low growth"]
      ]
    }
  ]
}
```

---

## Engineering & Engineering Economics

- **Engineering** is an application of science—an art composed of skill and simplicity in adapting knowledge to the uses of humanity. It is primarily a producer activity, essentially a physical process aimed at maximizing **physical efficiency**.
- **Engineering Economics** deals with decisions taken from need/want recognition to its satisfaction through developing alternatives, evaluating them, decision-making, and efficient execution.

```diagram
{
  "type": "row",
  "title": "From Physical Environment to Economic Satisfaction",
  "items": [
    { "label": "Physical Environment", "sub": "Engineering proposals" },
    { "label": "Production or Construction", "sub": "Transformation process", "highlight": true },
    { "label": "Economic Environment", "sub": "Wants satisfaction" }
  ]
}
```

---

## Economic Systems

An **economic system** is the entire set of arrangements and institutions meant to meet a society's two-fold objectives:
1. Increasing the availability of resources
2. Ensuring their economic use

Types of economic systems are based on **per capita income**, **prioritization of individuals in spending resources**, and **scarcity of both income and resources**.

### 1. Capitalist Economy

Characterized by **free markets** and the **absence of government intervention** in the economy.

| Merits | Demerits |
| --- | --- |
| Self-regulatory mechanism | Generates inequalities of income and wealth |
| Faster process of economic growth | Wide differences in economic opportunities |
| Decides *what* and *how* to produce via demand and supply | Distortion in production pattern; merit goods are not profitable |
| High degree of operative efficiency | Wastes productive resources; competition increases wastage |
| Flexibility to adapt to changed circumstances | Produces only profitable goods; loss of human values & welfare |

### 2. Socialist Economy & Mixed Economy

- **Socialist Economy:** Discards the market mechanism and replaces it with a regulatory authority (such as a planning commission), abolishing private property and inheritance.
  - **Merits:** Social security, elimination of economic fluctuations, coordinated development, elimination of social disputes.
  - **Demerits:** Cyclical fluctuations of national income and prices, inability to provide economic incentives, slow growth rate, poor labour productivity, and low per capita income.
- **Mixed Economy:** Avoids the ill-effects of both capitalism and socialism while securing the benefits of both. Features are selected based on how the market mechanism operates and its expected beneficial and harmful effects on society as a whole.

