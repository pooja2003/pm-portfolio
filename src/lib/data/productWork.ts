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
      "Approval on the template, manual or team-based, with a cap of 4 approvers. Approvers are notified in Salesforce and by email.",
      "A separate, optional approval on each generated document, used only when a client's process needs review of the specific output.",
      "Version control that allows several approved versions, with an admin-selected active version, so approving a new version never silently retires a working one.",
      "Generation from any Salesforce record: the user picks an active template, the record's data is merged in, and the PDF is produced on AWS.",
    ],
    decisions: ["quill-gates", "quill-cap", "quill-validate"],
    tradeoffs: [],
    validation:
      "During the build, every workflow rule was walked through real client approval scenarios with the company's product manager and technical product manager before it was built. That is design validation, not usage data. Today the product runs with 10 live clients, and the usage numbers that would show which rules earn their place are the open questions below.",
    outcome: [
      { label: "Documents generated a month", value: "1,000+", detail: "Across live clients" },
      { label: "Clients live", value: "10" },
      { label: "Onboarding, at most", value: "2 weeks", detail: "Depends on the client's documents" },
      { label: "Engineers who built v1", value: "1", detail: "Me" },
    ],
    outcomeNote: "Usage shows the product is part of client workflows. It does not yet show which rules earn their place: that is the first open question below.",
    openQuestions: [
      "Which approval gate do clients actually use? If most converge on one, the second should become simpler or default off.",
      "Is the 1,000 a month spread across all 10 clients, or carried by one or two? The answer decides whether to deepen the big accounts or fix adoption in the small ones.",
      "Which document types push onboarding to two weeks? Those are the first candidates for ready-made templates.",
    ],
  },
  {
    slug: "stratumai",
    name: "StratumAI",
    tagline: "Three AI agents research a company at the same time, instead of waiting on each other.",
    problemShort: "Three research agents ran one after another, though none of them needed another's output.",
    role: "Solo: problem, build, launch",
    timeframe: "2026",
    status: "Publicly launched",
    links: [
      { label: "Live demo", href: "https://stratumai.streamlit.app" },
      { label: "GitHub", href: "https://github.com/pooja2003/StratumAI" },
    ],
    problem: [
      "StratumAI writes a competitive intelligence brief on any company. Three agents gather the material: company news from web search, public sentiment from Reddit and Hacker News, and funding and hiring signals. A fourth agent, the writer, turns their findings into a six-section brief.",
      "In the first version the three research agents ran one after another. Each waited for the previous one to finish, so every brief took as long as all three searches added together.",
    ],
    insight:
      "For a public tool, waiting time decides whether anyone stays to read the answer. The model and the prompts were not the bottleneck. The order of execution was.",
    discovery: [
      "Checked what each research agent needs as input. All three need only the company name, so none of them depends on another.",
      "The one real dependency is the writer: it needs all three findings before it can start. That set the shape of the fix. Run the three together, then write.",
    ],
    diagram: "parallel",
    solution: [
      "The three research agents now run concurrently inside one LangGraph step, and the writer starts as soon as all three return.",
      "Finished briefs are cached in Redis for 6 hours, so a repeat request for the same company skips all four agents.",
      "Weekly briefs can be scheduled and arrive by email as a PDF. Schedules are stored in Supabase, so they survive an app restart.",
    ],
    decisions: ["stratum-parallel"],
    tradeoffs: [
      { decision: "Cache briefs for 6 hours", cost: "A repeat request inside the window gets the cached brief, so news from the last few hours can be missing." },
    ],
    validation:
      "Not measured yet, and I would rather say so than quote a number I can't show. The design guarantees the direction: a brief now waits for the slowest of the three agents instead of all three back to back. How much time that saves is the next thing to measure, by running the same queries through both versions and recording every run.",
    outcome: [],
    next: [
      "Benchmark it: the same set of company queries through the sequential and parallel versions, with the time of every run recorded and the script published in the repo.",
      "Let a brief finish with two of three agents when one fails, and say which section is missing.",
      "Add usage tracking, so the next decision rests on what users do rather than on speed alone.",
    ],
  },
  {
    slug: "batsmens-den",
    name: "Batsmen's Den",
    tagline: "I founded a cricket facility, then built the ERP it runs on. 709 bookings in its first ten weeks.",
    problemShort: "Customers pay for overs weeks before they play them, so a booking calendar alone cannot say what the ground earned or who still owes.",
    role: "Founder. Designed and built it alone",
    timeframe: "2026",
    status: "In daily use",
    note:
      "Figures come from the production database, 30 September to 6 December 2026. Revenue totals are left out.",
    problem: [
      "Batsmen's Den is a cricket practice facility in Dombivli: bowling-machine lanes, net and turf pitches, a coaching academy and a tuck shop. Each sells differently. Machine lanes sell by the over, mostly through prepaid packages. Nets and turf sell by the hour. Coaching is a monthly fee per batch. Students get a concession at some hours and not others.",
      "That mix breaks a plain booking app. Money and play happen on different days, one package is drawn down across many sessions, and the price depends on who is booking and when.",
    ],
    users: [
      "The owner, me: needs to know what the ground earned today, who owes what, and what stock and staff cost.",
      "Machine operators: need to see, before handing over a lane, whether the customer still owes money.",
      "Customers: regulars, students and coaching families, each on different prices and payment patterns.",
    ],
    insight:
      "The hard part of running a cricket ground is not the calendar. It is that money and play happen on different days. Every design decision followed from keeping those two honest with each other.",
    solution: [
      "A calendar that blocks double-booking across lanes, nets and turf.",
      "Prepaid over packages with drawdown, so every session spends from the right package.",
      "Pricing per customer type, completion and settlement of each booking, and cancellation credits.",
      "Coaching batches with attendance and monthly fee invoices.",
      "Stock and expenses for the tuck shop, and incentive pay for machine operators.",
      "An owner's dashboard. Built with Next.js and Postgres: 48 tables, 30 screens.",
    ],
    decisions: ["bd-revenue", "bd-debt", "bd-pricing"],
    tradeoffs: [],
    validation:
      "Every change was rehearsed against the live database inside a transaction that was then rolled back, so nothing about production data was guessed. That is how a ₹1,000 payment routed to a booking instead of the package behind it was found and repaired across 8 bookings, and how a duplicate stock entry that had doubled the water-bottle count was caught.",
    outcome: [
      { label: "Bookings in 10 weeks", value: "709", detail: "640 completed, 4 no-shows" },
      { label: "Entered live", value: "96%", detail: "Only 26 typed in after the fact" },
      { label: "Overs bowled", value: "11,289" },
      { label: "Customers", value: "400+" },
      { label: "Coaching enrolments", value: "31", detail: "68 sessions held" },
      { label: "Busiest day", value: "23", detail: "Bookings on 5 Dec 2026" },
    ],
    outcomeNote:
      "Every booking so far was entered from the owner's account. Six staff accounts across four roles exist, but the staff rollout has not started. This is ten weeks of one operator using it every day, not a team.",
    next: [
      "Roll it out to staff. The real test is whether operators can run a full shift on it without me.",
      "Track bookings entered per staff account, so the rollout has a number instead of a feeling.",
    ],
  },
];
