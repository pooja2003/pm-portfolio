export type Metric = {
  label: string;
  value: string;
  detail?: string;
};

export type Tradeoff = {
  decision: string;
  cost: string;
};

/** One decision, readable through two lenses. The signature element of the site. */
export type DecisionRecord = {
  id: string;
  title: string;
  project: string;
  /** "shipped" = real product work. "study" = Airtribe practice case study. */
  source: "shipped" | "study";
  kind: "Tradeoff" | "Scope" | "Validation" | "Prioritization";
  product: string;
  engineering: string;
  cost: string;
  evidence: string;
  result: string;
  href?: string;
};

export type Phase = {
  period: string;
  role: string;
  points: string[];
};

export type ProductWork = {
  slug: string;
  name: string;
  tagline: string;
  problemShort: string;
  role: string;
  timeframe: string;
  status: string;
  links?: { label: string; href: string }[];
  note?: string;
  problem: string[];
  users?: string[];
  insight: string;
  discovery?: string[];
  phases?: Phase[];
  diagram?: "parallel" | "approval";
  solution: string[];
  decisions: string[];
  tradeoffs: Tradeoff[];
  validation: string;
  outcome: Metric[];
  /** What the outcome figures do and do not show. */
  outcomeNote?: string;
  openQuestions?: string[];
  next?: string[];
};

export type CaseStudy = {
  slug: string;
  name: string;
  skillTag: string;
  program: string;
  /** Individual by default. */
  kind?: "individual" | "group";
  /** Where the figures come from: research, public data, estimate or target. */
  numbers?: string;
  oneLiner: string;
  context?: string[];
  problem?: string[];
  users?: string[];
  research?: string[];
  insights?: { title: string; detail: string }[];
  productGoal?: string;
  prioritization?: string[];
  solution?: { title: string; detail: string }[];
  tradeoffs?: Tradeoff[];
  metrics?: Metric[];
  outcome?: string[];
  nextSteps?: string[];
  credit?: string;
};
