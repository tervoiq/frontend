export type Plan = {
  name: string;
  tagline: string;
  features: string[];
  priceLabel?: string;
  pricing?: {
    plan: string;
    monthlyRate: string;
    billed: string;
    saving: string;
  }[];
  cta: string;
  highlighted: boolean;
};

/** Prices are not confirmed. Set the real value here when it is decided. */
export const PRICE_PLACEHOLDER = "Price TBA";

export const plans: Plan[] = [
  {
    name: "Tier 1: Starter",
    tagline: "For small teams organizing their first APIs.",
    cta: "Get Started",
    highlighted: false,
    pricing: [
      { plan: "Monthly plan", monthlyRate: "$19/month", billed: "Monthly", saving: "n/a" },
      {
        plan: "Annual plan",
        monthlyRate: "$15/month",
        billed: "$180/year",
        saving: "$48 a year (about 21%)",
      },
    ],
    features: [
      "Up to 5 registered APIs",
      "Up to 50 endpoints",
      "Up to 3 user accounts",
      "Request and event records, basic performance metrics, and incident tracking",
      "30 days of history",
      "Standard dashboards",
    ],
  },
  {
    name: "Tier 2: Professional",
    tagline: "For growing engineering teams that need deeper insight.",
    cta: "Explore Professional",
    highlighted: true,
    pricing: [
      { plan: "Monthly plan", monthlyRate: "$59/month", billed: "Monthly", saving: "n/a" },
      {
        plan: "Annual plan",
        monthlyRate: "$47/month",
        billed: "$564/year",
        saving: "$144 a year (about 20%)",
      },
    ],
    features: [
      "Up to 25 registered APIs",
      "Up to 250 endpoints",
      "Up to 10 user accounts",
      "Everything in Starter",
      "Expanded performance analytics and historical comparisons",
      "Downloadable observability and performance reports",
      "Role-based access and activity logs",
      "12 months of history",
    ],
  },
  {
    name: "Tier 3: Enterprise",
    tagline: "For organizations running many services and environments.",
    priceLabel: "Custom pricing",
    cta: "Contact Sales",
    highlighted: false,
    features: [
      "Everything in Professional",
      "Multiple service environments",
      "Advanced role-based access controls",
      "Extended history and reporting",
      "Custom limits on registered APIs, endpoints and user accounts",
      "Priority support and onboarding assistance",
    ],
  },
];
