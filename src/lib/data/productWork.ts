import { ProductWork } from "@/lib/types";

export const productWork: ProductWork[] = [
  {
    slug: "quillstudio",
    name: "QuillStudio",
    tagline: "A Salesforce-native document generation app. I built it alone, then took over running it.",
    problemShort: "Enterprise teams were filling document templates by hand, and every manual handoff lost a client's approval policy.",
    role: "Sole engineer, then Product Manager",
    timeframe: "2025 to now",
    status: "Live with 10 clients",
    note:
      "QuillStudio is a Salesforce managed package built at Exceller Tech. This case study covers product decisions and workflow design, not the internal architecture or data model.",
    problem: [
      "Enterprise Salesforce teams need contracts, approval forms and client paperwork generated straight from CRM records, with review built in before anything goes out.",
      "The default is a manual, off-platform process: export the data, fill a template by hand, chase sign-off over email. It is slow, and every handoff is a place where a client's real approval policy quietly gets lost.",
    ],
    users: [
      "Template authors, often legal or admin teams, who need confidence that a broken template can never reach production.",
      "Document generators in sales and operations, who need a fast path when no review is needed and a real approval trail when it is.",
    ],
    insight:
      "These two groups need control at different moments. Treating approval as one on/off switch would force every client into the same process, and no two enterprise clients share one approval process.",
    phases: [
      {
        period: "2025 to 2026",
        role: "Sole engineer, as Product Engineer",
        points: [
          "Built QuillStudio from first idea to a packaged Salesforce app, as the only engineer on it.",
          "Worked through workflow design with the company's product manager and technical product manager, against real client approval scenarios.",
          "Took the package through Salesforce's security review for managed packages.",
        ],
      },
      {
        period: "2026 to now",
        role: "Product Manager",
        points: [
          "Own the roadmap, priorities, go-to-market and client onboarding.",
          "Run every client demo myself, positioning QuillStudio against established players like Conga.",
          "Sort client requests into reusable product features versus one-off customizations, so the roadmap builds product instead of custom work.",
          "Lead a dedicated team of 4, and still build the most complex features when that is the fastest way to ship.",
        ],
      },
    ],
    diagram: "approval",
    solution: [
      "Template types and a tag reference sheet, so admins build documents with dynamic fields pulled from the record.",
      "Validation on upload: every dynamic tag is extracted and checked, and an invalid tag fails immediately with a clear error instead of producing a broken document later.",
      "Approval on the template, manual or team-based, with a cap on approvers.",
      "A separate, optional approval on each generated document, used only when a client's process needs review of the specific output.",
      "Version control that allows several approved versions, with an admin-selected active version, so approving a new version never silently retires a working one.",
      "Generation from any Salesforce record: the user picks an active template, the record's data is merged in, and the PDF is produced on AWS.",
    ],
    decisions: ["quill-gates", "quill-cap", "quill-validate"],
    tradeoffs: [],
    validation:
      "During the build, the workflow was checked against real client approval scenarios with the product manager and technical product manager, then went through Salesforce's security review for managed packages. Today it runs with 10 live clients.",
    outcome: [
      { label: "Clients live", value: "10" },
      { label: "Engineers who built v1", value: "1", detail: "Me" },
      { label: "Team I lead now", value: "4" },
    ],
    outcomeNote: "These show scale, not impact. The impact numbers are the open questions below.",
    openQuestions: [
      "Which approval gate do clients actually use? If most converge on one, the second should become simpler or default off.",
      "How long does a new client take from signing to their first generated document? That is the onboarding number I want to drive down.",
      "How many documents does each client generate a month? Usage, not client count, says whether QuillStudio has become part of their workflow.",
    ],
  },
  {
    slug: "stratumai",
    name: "StratumAI",
    tagline: "Three AI agents research a company in parallel. The speed-up was measured before it shipped.",
    problemShort: "Three agents ran one after another, so every extra agent a question touched made people wait longer.",
    role: "Solo: problem, architecture, build, launch",
    timeframe: "2025",
    status: "Publicly launched",
    links: [
      { label: "Live demo", href: "https://stratumai.streamlit.app" },
      { label: "GitHub", href: "https://github.com/pooja2003/StratumAI" },
    ],
    problem: [
      "StratumAI is a competitive intelligence tool. Three specialized AI agents research a company, analyse public sentiment and track financial signals, then the results are merged into one structured brief.",
      "In the first version the agents ran one after another. Response time grew with every agent a query touched: a query needing three agents took roughly three times as long as one needing a single agent.",
    ],
    insight:
      "For a public tool with no captive audience, waiting time decides whether anyone stays to read the answer. The bottleneck was not the model or the prompts. It was an architecture choice: agents were waiting on each other when most of them did not need to.",
    discovery: [
      "Mapped which agents genuinely depended on another agent's output, and which ran in sequence only because that was the simplest way to write version one.",
      "Timed each agent call. The independent agents took as long as the dependent ones, so there was no quick fix hiding in tuning. The fix had to be structural.",
    ],
    diagram: "parallel",
    solution: [
      "Rebuilt orchestration so independent agents run at the same time, and their results are merged once every required output is back.",
      "Kept a sequential path for agents with a real data dependency, so correctness was never traded for speed.",
      "Added Redis caching so repeat or overlapping queries skip a full re-run.",
      "Persisted job state in Supabase so in-flight work survives a restart in a multi-user environment.",
    ],
    decisions: ["stratum-parallel", "stratum-retry"],
    tradeoffs: [
      { decision: "Caching with a bounded expiry", cost: "Faster repeat queries and lower cost per query, at the risk of serving a slightly stale result inside the expiry window." },
      { decision: "Restart-survivable job state", cost: "Real engineering complexity that a stateless design would avoid, accepted because losing in-flight work is worse for users." },
    ],
    validation:
      "Before launch, the same 50 test queries ran through the sequential version and the parallel version, with everything else held constant. The comparison had to happen before launch. A speed claim without a baseline is a guess.",
    outcome: [
      { label: "Faster than sequential", value: "58%", detail: "Across the 50-query benchmark" },
      { label: "Benchmark queries", value: "50", detail: "Same queries, both versions" },
    ],
    outcomeNote: "Measured before launch, with everything except the orchestration held constant.",
    next: [
      "Grow the benchmark past 50 queries to test the parallel path on more varied query shapes, not only the average.",
      "Show per-agent cost and latency to the user, so the speed and cost tradeoff is visible instead of assumed.",
    ],
  },
];
