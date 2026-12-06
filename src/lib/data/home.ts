export const hero = {
  eyebrow: "Product Manager · Exceller Tech · Mumbai",
  lineA: "I built the product.",
  lineB: "I ran it.",
  intro:
    "In June 2025 I started building QuillStudio, a Salesforce document product, as its only engineer. Since June 2026 I've run it as Product Manager, with 10 clients live. I also ship AI features, from Agentforce workflows to a multi-agent research tool.",
  status: "Open to Product Manager roles",
};

export const manifesto = [
  { t: "A product call is only as good as its estimate of what it will cost to build. I've sat on" },
  { t: "both sides", accent: true },
  { t: "of the spec, so when I promise a client a feature, I already know what it will take." },
];

export const credentials = [
  { k: "Certified", v: "Salesforce Agentforce Specialist" },
  { k: "Certified", v: "Salesforce Data Cloud Consultant" },
  { k: "Education", v: "B.E. Computer Engineering, AI/ML Honors · 9.65 CGPA" },
  { k: "Builds with", v: "Salesforce, Python, Node.js, AWS Lambda, LLMs and RAG, SQL, Figma" },
];

export type Chapter = {
  month: string;
  year: string;
  role: string;
  headline: string;
  stat: { value: string; label: string };
  points: string[];
};

export const chapters: Chapter[] = [
  {
    month: "06",
    year: "2024",
    role: "Software Developer",
    headline: "Shipped what others specced.",
    stat: { value: "6", label: "integration launches, zero critical incidents" },
    points: [
      "Took enterprise integrations from requirements to go-live on Node.js and AWS Lambda.",
      "Outstanding Performance Award for the fastest feature-to-production turnaround on the team.",
    ],
  },
  {
    month: "06",
    year: "2025",
    role: "Product Engineer",
    headline: "Built QuillStudio, alone.",
    stat: { value: "1", label: "engineer, from first line to Salesforce security review" },
    points: [
      "Designed its approval workflow: two independent gates, a 4-approver cap, and broken templates rejected at upload.",
      "Shipped Agentforce AI workflows for enterprise clients that cut manual work by up to 40%.",
    ],
  },
  {
    month: "06",
    year: "2026",
    role: "Product Manager",
    headline: "Now I decide what gets built.",
    stat: { value: "10", label: "clients live on QuillStudio" },
    points: [
      "Own the roadmap, go-to-market against Conga, and every client demo.",
      "Lead a team of 4, mentor 10 juniors, and still build the hardest features myself.",
    ],
  },
];

export type Work = {
  slug?: string;
  name: string;
  kicker: string;
  summary: string;
  metrics: { value: string; label: string }[];
  links?: { label: string; href: string }[];
  visual: "approval" | "parallel" | "booking";
  tone: "night" | "paper" | "quiet";
};

export const works: Work[] = [
  {
    slug: "quillstudio",
    name: "QuillStudio",
    kicker: "Salesforce-native document generation",
    summary:
      "I built it as the only engineer, then took over as its Product Manager. Every approval rule in it exists because a real client's process needed it.",
    metrics: [
      { value: "10", label: "clients live" },
      { value: "1", label: "engineer for v1" },
      { value: "4", label: "on the team now" },
    ],
    visual: "approval",
    tone: "night",
  },
  {
    slug: "stratumai",
    name: "StratumAI",
    kicker: "Multi-agent company research",
    summary:
      "Three AI agents were waiting on each other. I rebuilt them to run in parallel, and proved the gain on a benchmark before launch.",
    metrics: [
      { value: "58%", label: "faster answers" },
      { value: "50", label: "query benchmark" },
    ],
    links: [
      { label: "Live demo", href: "https://stratumai.streamlit.app" },
      { label: "GitHub", href: "https://github.com/pooja2003/StratumAI" },
    ],
    visual: "parallel",
    tone: "paper",
  },
  {
    name: "Batsmen's Den",
    kicker: "Booking and operations for a cricket facility",
    summary:
      "Nets, bowling machines, turf and coaching, all booked and run from one system I built for a real business with real customers.",
    metrics: [
      { value: "Oct '26", label: "in daily use since" },
      { value: "4", label: "services, one schedule" },
    ],
    visual: "booking",
    tone: "quiet",
  },
];
