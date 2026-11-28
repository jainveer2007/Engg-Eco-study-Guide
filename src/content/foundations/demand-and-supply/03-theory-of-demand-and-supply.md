## Nature of Demand

Demand requires three combined elements: **desire**, **ability**, and **willingness** to buy a product or service.

```diagram
{
  "type": "row",
  "title": "Progression from Desire to Demand",
  "items": [
    { "label": "Desire", "sub": "Just a wish on the part of the consumer to possess a commodity" },
    { "label": "Want", "sub": "Desire backed by purchasing power and willingness to buy" },
    { "label": "Demand", "sub": "Wish to get a definite quantity at a given price backed by sufficient purchasing power", "highlight": true }
  ]
}
```

### Three Important Rules About Quantity Demanded

1. **Desired Purchase vs. Actual Purchase:** Quantity demanded is the *desired* purchase, whereas the quantity actually bought is the *actual purchase*.
2. **Flow Over Time:** Quantity demanded is always considered a flow measured over a period of time (e.g., 10 oranges *per day* or *per week*).
3. **Meaningful Only at a Given Price:** Saying "demand for oranges is 10 units per week at a price of Rs. 100 per dozen" is a complete, meaningful microeconomic statement.

---

## Law of Demand & Demand Schedule

The **Law of Demand** states that there is an **inverse relationship** between the quantity demanded of a commodity and its price, given all other factors influencing demand remain constant. This yields a demand curve sloping **downwards to the right**.

| Price of Apple per Kg (Rs.) | Quantity Demanded of Apples (Kg per week) |
| --- | --- |
| 100 | 15 |
| 200 | 12 |
| 300 | 8 |
| 400 | 3 |

```diagram
{
  "type": "gr",
  "title": "Demand Curve (Apples Example)",
  "caption": "As price rises from Rs. 100 to Rs. 400 per kg, weekly quantity demanded falls from 15 kg to 3 kg.",
  "width": 360,
  "height": 220,
  "axes": {
    "xLabel": "Quantity Demanded (Apples Kg/Week)",
    "yLabel": "Price (Rs.)",
    "xMin": 0,
    "xMax": 17,
    "yMin": 0,
    "yMax": 450
  },
  "curves": [
    {
      "label": "Demand (D)",
      "color": "ac",
      "points": [[15, 100], [12, 200], [8, 300], [3, 400]]
    }
  ],
  "markers": [
    { "x": 15, "y": 100, "label": "a" },
    { "x": 12, "y": 200, "label": "b" },
    { "x": 8, "y": 300, "label": "c" },
    { "x": 3, "y": 400, "label": "d" }
  ]
}
```

---

## Why Does a Demand Curve Slope Downwards?

Two effects operate simultaneously whenever the price of a commodity changes:

1. **Substitution Effect (SE):** Results from a change in the *relative price* of a commodity.
   - *Example:* Suppose a Pepsi can is Rs. 30 and a Coke can is Rs. 20. If Coke's price rises to Rs. 25 while Pepsi stays at Rs. 30, Pepsi becomes relatively cheaper than Coke (even though Pepsi's absolute price did not change).
2. **Income Effect (IE):** Results from a change in the *total purchasing power* (real income) of the consumer.
   - *Example:* As the price of mangoes falls, the purchasing power of the consumer's given money income rises, allowing them to buy more mangoes (and potentially other commodities) with the same money income.

$$\text{Price Effect (PE)} = \text{Substitution Effect (SE)} + \text{Income Effect (IE)}$$

---

## Concept of Supply & Profit Maximization

- **Supply** refers to the quantity of a commodity that producers are willing to sell at different prices per unit of time: $S_t = g(P_t)$.
- **Law of Supply:** Higher price means higher potential profit, so producers supply more at a higher price and smaller quantities at a lower price—a **direct relationship** between price and quantity supplied.

A producer aims to maximize profits:

$$\text{Profit} = TR - TC, \qquad TR = q \times p, \qquad TC = q \times AC$$

*(where $AC$ is average cost)*

### General Supply Function

$$S_t = g(P_1, P_2, P_3, \dots, P_n, F_1, \dots, F_n, T, G, \dots)$$

Where:
- **$Q_s$ ($S_t$):** quantity of the commodity supplied
- **$P_1$:** price of that commodity; **$P_2, P_3, \dots, P_n$:** prices of other commodities
- **$F_1, \dots, F_n$:** prices of all factors of production
- **$T$:** state of technology
- **$G$:** goal of the producer
