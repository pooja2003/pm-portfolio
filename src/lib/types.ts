export type Metric = {
  label: string;
  value: string;
  detail?: string;
};

export type CaseStudySection = {
  heading: string;
  body: string[];
};

export type Tradeoff = {
  decision: string;
  cost: string;
};

// Deep template used for the 3 hero "Product Work" projects
export type ProductWork = {
  slug: string;
  name: string;
  tagline: string;
  role: string;
  timeframe: string;
  status: string;
  tags: string[];
  heroMetric: Metric;
  links?: { label: string; href: string }[];
  problem: string;
  insight: string;
  decision: string;
  discovery?: string[];
  solution: string[];
  tradeoffs: Tradeoff[];
  validation: string;
  outcome: Metric[];
  launch?: string;
  nextSteps?: string[];
  ndaNote?: string;
};

// Lighter template used for the 9 Airtribe / PM case studies
export type CaseStudy = {
  slug: string;
  name: string;
  skillTag: string;
  program: string;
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

export type Principle = {
  title: string;
  body: string;
};

export type ToolkitGroup = {
  category: string;
  items: string[];
};

export type Decision = {
  decision: string;
  why: string;
  tradeoff: string;
  evidence: string;
  result: string;
};

export type ExperienceBullet = {
  text: string;
};

export type Achievement = {
  title: string;
  detail: string;
};
