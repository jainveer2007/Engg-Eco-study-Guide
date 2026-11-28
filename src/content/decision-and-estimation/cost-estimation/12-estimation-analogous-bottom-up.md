## 1. Analogous Estimate

An **Analogous Estimate** is a **top-down approach** that relies on historical data and expert judgment to provide a rough estimate for a new project by comparing it to similar past projects.

- Useful during **early stages of project planning** when limited information is available.
- Accuracy depends on **quality of historical data**, **expertise of individuals**, and **degree of similarity** between the reference project and the new project.
- Provides a rough estimate and should be paired with other estimation techniques for higher accuracy.

### Process Flow for Analogous Estimation

```diagram
{
  "type": "row",
  "title": "Analogous Estimation Process Flow",
  "items": [
    { "label": "1. Identify Reference Project", "sub": "Match nature, scope & complexity" },
    { "label": "2. Gather Data", "sub": "Plans, budgets & schedules" },
    { "label": "3. Analyze Differences", "sub": "Compare size, tech & constraints" },
    { "label": "4. Adjustment Factors", "sub": "Adjust for regulatory/tech gaps", "highlight": true },
    { "label": "5. Calculate Estimate", "sub": "Compute adjusted duration or cost" }
  ]
}
```

### Worked Example: Content Management System (CMS) Effort

- **Previous CMS Project:** Size = `10,000 lines of code`, Effort = `1,000 person-hours`, Development time = `3 months`.
- **New CMS Project:** Size = `15,000 lines of code`, Desired time = `4 months`, Effort = unknown.

```text
Estimated Effort = (Previous Effort) × (New Size) / (Previous Size)
Estimated Effort = 1,000 person-hours × (15,000 / 10,000)
Estimated Effort = 1,500 person-hours
```

---

## 2. Bottom-Up Estimate

Commonly used in software engineering and project management, **Bottom-Up Estimation** breaks a project down into smaller, granular, manageable components or tasks, estimates the effort/cost/resources for each individual task, and aggregates them to produce a total project estimate.

- **Advantage:** Offers **increased accuracy**.
- **Trade-off:** **More time-consuming** than top-down methods; requires balancing detail level against estimation time and updating estimates as the project progresses.

### Bottom-Up Process Workflow

```diagram
{
  "type": "stk",
  "title": "Bottom-Up Estimation Workflow",
  "items": [
    { "label": "1. Task Identification", "sub": "Decompose project into granular units of work" },
    { "label": "2. Task Estimation", "sub": "Estimate effort, time, and resources per task" },
    { "label": "3. Aggregation", "sub": "Sum all task estimates into project total", "highlight": true },
    { "label": "4. Contingency", "sub": "Add buffer for uncertainties and risks" },
    { "label": "5. Validation", "sub": "Review with stakeholders to spot discrepancies" },
    { "label": "6. Documentation", "sub": "Record breakdown, assumptions, and buffer" }
  ]
}
```

### Worked Example: Small-Business CMS Project

1. **Identify High-Level Tasks & Sub-Tasks:** For example, *Backend Development* is broken into: setup project environment, database schema, API endpoints, user authentication, storage/retrieval logic, error handling/validation, and documentation—summing to `300 hours`.
2. **Aggregate All Project Tasks:**

| Task | Estimated Effort |
| --- | --- |
| Requirements gathering & analysis | 40 hours |
| Database design | 20 hours |
| User interface design | 30 hours |
| Backend development | 300 hours |
| Frontend development | 250 hours |
| Testing and QA | 80 hours |
| Deployment and launch | 20 hours |
| **Base Total Effort** | **740 hours** |

3. **Apply Contingency Buffer (+20%):**

```text
Total Estimated Effort = 740 × 1.20 = 888 hours
```

:::key
Bottom-up estimation improves resource allocation and exposes potential bottlenecks early, though actual timelines still depend on team efficiency, external dependencies, and scope changes.
:::

