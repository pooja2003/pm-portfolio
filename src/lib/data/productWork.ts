import { ProductWork } from "@/lib/types";

export const productWork: ProductWork[] = [
  {
    slug: "stratumai",
    name: "StratumAI",
    tagline: "Parallel multi-agent orchestration, validated before it shipped.",
    role: "Product Owner — solo",
    timeframe: "2025",
    status: "Publicly launched",
    tags: ["AI Orchestration", "Multi-Agent Systems", "Product Owner"],
    heroMetric: { label: "Latency reduction vs. sequential execution", value: "58%", detail: "50-query controlled benchmark" },
    links: [
      { label: "Live Demo", href: "https://stratumai.streamlit.app" },
      { label: "GitHub", href: "https://github.com/pooja2003" },
    ],
    problem:
      "StratumAI runs multiple AI agents against a single query to produce a complete answer. In the first working version, those agents ran sequentially — one finished before the next started. Response time scaled linearly with the number of agents a query touched: a query needing three agents took roughly three times as long as a query needing one.",
    insight:
      "Watching the sequential version under test load made the problem concrete, not theoretical. For a publicly reachable tool with no captive audience, latency wasn't a technical nicety — it was the single biggest lever on whether someone stayed to see the output or closed the tab. The bottleneck wasn't model quality or prompt design. It was an architecture decision: agents were waiting on each other when most of them didn't need to.",
    decision:
      "Parallelize agent execution wherever agents didn't have a genuine data dependency on each other's output, instead of running the whole chain sequentially by default.",
    discovery: [
      "Mapped which agents in the pipeline actually depended on another agent's output versus which were running sequentially only because that was the simplest way to write the first version.",
      "Confirmed the assumption with a timing breakdown per agent call — the independent agents were, on average, taking as long individually as the dependent ones, meaning there was no free lunch hiding in 'just make it faster'; the fix had to be structural.",
    ],
    solution: [
      "Rebuilt the orchestration layer so independent agents fire concurrently, with results aggregated once all required outputs are back.",
      "Kept a sequential fallback path for agents with genuine data dependencies, so correctness never got traded for speed.",
      "Added Redis-backed caching so repeat or overlapping queries didn't force a full agent re-run.",
    ],
    tradeoffs: [
      { decision: "Redis caching with a bounded TTL", cost: "Faster repeat queries and lower compute cost, at the cost of occasionally serving a slightly stale result inside the TTL window instead of always recomputing fresh." },
      { decision: "Per-agent retry logic with a capped retry count", cost: "Higher reliability when a single agent call fails transiently, at the cost of added latency and duplicate compute on the retried call — uncapped retries would have traded speed for reliability with no ceiling." },
      { decision: "Restart-survivable intermediate state", cost: "A multi-user environment can't afford to lose in-flight work on a restart, so state had to persist — which is real engineering complexity a simpler, stateless, restart-from-scratch design would have avoided." },
    ],
    validation:
      "Before shipping the parallel version, I ran a controlled benchmark: the same 50 test queries against both the sequential baseline and the new parallel orchestration, holding everything else constant. The comparison had to happen before launch, not after — a speed claim without a baseline benchmark is a guess.",
    outcome: [
      { label: "Latency reduction vs. sequential execution", value: "58%", detail: "Measured across the 50-query benchmark set" },
      { label: "Benchmark queries", value: "50", detail: "Controlled, same-query comparison" },
      { label: "Lifecycle owned solo", value: "100%", detail: "Problem framing, architecture, build, and public launch" },
    ],
    launch: "Publicly launched at stratumai.streamlit.app.",
    nextSteps: [
      "Expand the benchmark set past 50 queries to stress-test the parallel path under more varied query shapes, not just confirm the average.",
      "Surface per-agent cost and latency to the user, so the speed/cost tradeoff embedded in the caching and retry logic is visible instead of assumed.",
    ],
  },
  {
    slug: "quillstudio",
    name: "QuillStudio",
    tagline: "A Salesforce document-generation product with configurable, two-stage approval gates.",
    role: "Sole engineer, embedded in product discussions",
    timeframe: "2024 – Present",
    status: "In Salesforce security review, pre-AppExchange listing",
    tags: ["Salesforce 2GP", "Enterprise Product", "Approval Workflows"],
    heroMetric: { label: "Built solo, guided by a TPM + PM", value: "1 engineer", detail: "Concept through build" },
    ndaNote:
      "QuillStudio is a Salesforce 2nd-Generation Managed Package built at Exceller Tech. Under NDA, this case study covers the product decisions and workflow design I contributed to and built — not the internal architecture, data model, or implementation.",
    problem:
      "Enterprise Salesforce clients needed a way to generate documents — contracts, approval forms, client-facing paperwork — directly from CRM records, with review built in before anything went out. The alternative most teams default to is a manual, off-platform process: export data, fill a template by hand, route it for sign-off over email. That's slow, and every manual handoff is a place a client's actual approval policy quietly gets lost.",
    insight:
      "The two teams that would use this — the people building templates and the people generating documents from records — needed different levels of control at different moments. A template author needed confidence a broken template couldn't reach production. A document generator needed a fast path when no review was warranted, and a real approval trail when it was. Treating 'approval' as a single on/off switch for the whole product would have forced every client into the same process, and enterprise clients don't share one approval process.",
    decision:
      "Split approval into two independent gates instead of one: approval on the template itself (does this template meet the org's standard before anyone can generate from it), and, separately, approval on each generated document (does this specific output need sign-off before it's released). A client can require both, either, or neither, per template type.",
    discovery: [
      "Working through template configuration with the product manager and technical product manager surfaced that 'approval required' meant different things to different stakeholders — legal wanted template-level control, ops wanted per-document control, and neither wanted to be blocked by the other's requirement.",
    ],
    solution: [
      "Template Type Configuration: admins define template types and use a tag reference sheet to build documents with dynamic tags.",
      "Template parsing and validation: on upload, the system scans the document, extracts every dynamic tag, and validates them — an invalid tag fails immediately with a clear error instead of silently producing a broken document later.",
      "Configurable approval on the template: manual or team-based approval type, with a capped number of approvers per template so review doesn't become an unbounded committee.",
      "Independent, configurable approval on the generated document: a second gate, only invoked if the client's process requires review of the specific output, not just the template it came from.",
      "Version control: multiple approved template versions can exist at once, with an explicit admin-selected active version when more than one is approved — so approving a new version doesn't silently retire a working one.",
      "Generation pipeline: user selects an active template against a Salesforce record, the system pulls the record's dynamic data, and sends template plus data to AWS to generate the PDF.",
    ],
    tradeoffs: [
      { decision: "Cap approvers at 4 per template", cost: "Keeps review fast and accountable, at the cost of clients with larger legal or compliance teams needing to designate a smaller approval subset rather than including everyone." },
      { decision: "Two separate approval gates instead of one combined flow", cost: "More configuration surface for admins to set up correctly, in exchange for not forcing every client into a single rigid approval model." },
      { decision: "Hard validation on dynamic tags at upload, not at generation time", cost: "Slower template onboarding — a bad tag has to be fixed before the template can be saved at all — in exchange for guaranteeing a document can never be generated from a template with an unresolved tag." },
    ],
    validation:
      "Validated the workflow the way enterprise Salesforce products get validated pre-launch: internal review with the product manager and technical product manager against real client approval scenarios, followed by Salesforce's own security review process, which the package is currently in — the mandatory gate before any 2GP package can be listed publicly on AppExchange.",
    outcome: [
      { label: "Enterprise deployment status", value: "In review", detail: "Salesforce security review — final gate before AppExchange listing" },
      { label: "Engineer on the build", value: "1", detail: "Sole technical owner, embedded in product discussions with TPM + PM" },
    ],
    nextSteps: [
      "Once past security review: instrument adoption of the two-gate approval model specifically, to see whether clients actually use both gates or converge on one — that data should shape whether the second gate stays optional or gets simplified.",
    ],
  },
  {
    slug: "whatsapp-salesforce",
    name: "WhatsApp × Salesforce",
    tagline: "Bringing conversational, consent-based messaging into the Salesforce record.",
    role: "Engineer, embedded in product discussions",
    timeframe: "2025 – Present",
    status: "In active development",
    tags: ["Salesforce Integration", "Conversational Channel", "In Progress"],
    heroMetric: { label: "Status", value: "In progress", detail: "Active build at Exceller Tech" },
    problem:
      "Enterprise Salesforce clients run customer conversations on WhatsApp, but that conversation history and context live outside the CRM record it belongs to. Support and sales teams end up switching between WhatsApp Business and Salesforce to reconstruct a single customer's context, and nothing about a WhatsApp thread automatically becomes structured CRM data.",
    insight:
      "This is an integration problem with real product constraints attached, not a plumbing problem. WhatsApp's Business API distinguishes between business-initiated and user-initiated messages, requires pre-approved templates for the former, and requires explicit customer opt-in — none of which map cleanly onto how a Salesforce record normally gets updated. The product question isn't 'can we connect these two systems,' it's 'what does a compliant, useful conversation-to-record mapping actually look like.'",
    decision:
      "This project is still in build, so the specifics of what shipped aren't settled yet. What's fixed is the constraint set the product has to work inside: message template approval, opt-in and consent handling, and a clear mapping between a WhatsApp conversation and the Salesforce object it updates.",
    solution: [
      "Working through the same kind of product discussions as QuillStudio — embedded with the team defining what data flows where, and what a client-configurable version of this integration needs to support.",
    ],
    tradeoffs: [],
    validation:
      "In progress — this case study will be updated with validation detail and outcomes once the integration reaches a shippable milestone.",
    outcome: [],
  },
];
