export const CURRICULUM_CATEGORIES = [
  {
    id: 'foundations',
    label: 'Foundations & Demand-Supply',
    co: 'MEE2003.1',
    subcategories: [
      {
        id: 'introduction',
        label: 'Introduction to Economics',
        lessonIds: [
          'l01-intro-engineering-economics',
          'l02-micro-macro-economic-goals',
        ],
      },
      {
        id: 'demand-and-supply',
        label: 'Demand & Supply',
        lessonIds: [
          'l03-theory-of-demand-and-supply',
          'l04-demand-and-supply-analysis',
          'l05-demand-supply-numericals',
        ],
      },
      {
        id: 'elasticity',
        label: 'Elasticity of Demand',
        lessonIds: [
          'l06-elasticity-of-demand',
          'l07-elasticity-numericals',
        ],
      },
    ],
  },
  {
    id: 'decision-and-estimation',
    label: 'Decision Making & Estimation',
    co: 'MEE2003.1',
    subcategories: [
      {
        id: 'decision-making',
        label: 'Economic Decision Making',
        lessonIds: [
          'l08-economic-decision-making',
          'l09-importance-in-engineering-projects',
        ],
      },
      {
        id: 'cost-estimation',
        label: 'Types of Estimation',
        lessonIds: [
          'l10-estimation-rom-budget',
          'l11-estimation-definitive-parametric',
          'l12-estimation-analogous-bottom-up',
        ],
      },
    ],
  },
  {
    id: 'investment-evaluation',
    label: 'Investment & Capital Budgeting',
    co: 'MEE2003.2',
    subcategories: [
      {
        id: 'payback-and-tvm',
        label: 'Payback, ROR & Time Value',
        lessonIds: [
          'l14-simple-payback-and-ror',
          'l15-time-value-of-money',
        ],
      },
      {
        id: 'discounted-cash-flow',
        label: 'NPV & IRR Analysis',
        lessonIds: [
          'l16-net-present-value',
          'l17-npv-numericals',
          'l18-internal-rate-of-return',
          'l19-irr-numericals',
        ],
      },
    ],
  },
  {
    id: 'cost-and-breakeven',
    label: 'Cost Analysis & Break-Even',
    co: 'MEE2003.3 / MEE2003.4',
    subcategories: [
      {
        id: 'cost-and-lifecycle',
        label: 'Cost & Life Cycle Analysis',
        lessonIds: [
          'l20-cost-concepts-classification',
          'l21-life-cycle-cost-financing',
        ],
      },
      {
        id: 'break-even-analysis',
        label: 'Break-Even (CVP) Analysis',
        lessonIds: [
          'l22-break-even-analysis',
          'l23-bea-core-numericals',
          'l24-bea-pv-margin-numericals',
        ],
      },
    ],
  },
  {
    id: 'budgeting-and-risk',
    label: 'Budgeting & Risk Analysis',
    co: 'MEE2003.3 / MEE2003.5',
    subcategories: [
      {
        id: 'budgeting',
        label: 'Budgets & Budgetary Control',
        lessonIds: [
          'l26-budget-and-budgetary-control',
          'l27-concept-of-budgeting',
          'l28-types-of-budgets',
        ],
      },
      {
        id: 'risk-analysis',
        label: 'Risk vs. Returns',
        lessonIds: ['l29-risk-and-risk-vs-returns'],
      },
    ],
  },
];

export const LESSON_ORDER = CURRICULUM_CATEGORIES.flatMap((category) =>
  category.subcategories.flatMap((sub) => sub.lessonIds)
);

