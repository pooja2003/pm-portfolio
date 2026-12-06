import { DecisionRecord } from "@/lib/types";

export const decisions: DecisionRecord[] = [
  {
    id: "quill-gates",
    title: "Split approval into two independent gates",
    project: "QuillStudio",
    source: "shipped",
    kind: "Scope",
    product:
      "Legal wanted control over a template before anyone could generate from it. Operations wanted control over specific documents. One approval switch would have forced every client into someone else's process.",
    engineering:
      "Two gates, one on the template and one on each generated document, each optional per template type. A client can require both, either or neither.",
    cost: "More configuration surface for admins to set up correctly.",
    evidence: "Working sessions with the company's PM and TPM against real client approval scenarios.",
    result: "Shipped in the product that is now live with 10 clients.",
    href: "/work/quillstudio",
  },
  {
    id: "stratum-parallel",
    title: "Run independent agents in parallel",
    project: "StratumAI",
    source: "shipped",
    kind: "Validation",
    product:
      "People were waiting on answers, and the wait grew with every agent a question touched. For a public tool, wait time decides whether anyone stays to read the result.",
    engineering:
      "Only some agents depended on another's output. Independent agents now run concurrently, and dependent ones keep a sequential path, so speed never costs correctness.",
    cost: "Concurrency forced caching, capped retries and restart-survivable state.",
    evidence: "The same 50 queries, run through both versions before launch.",
    result: "58% faster than sequential, measured before it shipped.",
    href: "/work/stratumai",
  },
  {
    id: "quill-cap",
    title: "Cap approvers at 4 per template",
    project: "QuillStudio",
    source: "shipped",
    kind: "Tradeoff",
    product:
      "An unlimited approver list turns review into a committee, and every template launch moves at the pace of its slowest reviewer.",
    engineering:
      "A hard limit of 4 approvers, enforced in both approval gates, keeps every approval chain short and traceable.",
    cost: "Clients with large legal teams must choose a smaller approval group.",
    evidence: "Input from the PM and TPM during template configuration design.",
    result: "A bounded, accountable review step in both gates.",
    href: "/work/quillstudio",
  },
  {
    id: "quill-validate",
    title: "Reject broken templates at upload, not at generation",
    project: "QuillStudio",
    source: "shipped",
    kind: "Tradeoff",
    product:
      "A broken template should fail while an admin is setting it up, not later when someone generates a document from it.",
    engineering:
      "Every dynamic tag is extracted and validated when the template is uploaded. An invalid tag blocks the save with a clear error.",
    cost: "Slower template onboarding, because every bad tag must be fixed before saving.",
    evidence: "Built into the upload flow: an invalid tag fails immediately with a clear error.",
    result: "No document can be generated from a template with an unresolved tag.",
    href: "/work/quillstudio",
  },
  {
    id: "stratum-retry",
    title: "Retry failed agents, but cap the retries",
    project: "StratumAI",
    source: "shipped",
    kind: "Tradeoff",
    product:
      "One flaky API call should not sink an entire research brief the user is waiting for.",
    engineering:
      "Each agent retries on transient failure, up to a fixed count. Uncapped retries would trade speed for reliability with no ceiling.",
    cost: "Added latency and duplicate cost on every retried call.",
    evidence: "Designed for transient failures in external search and model calls.",
    result: "Higher reliability without unbounded waiting.",
    href: "/work/stratumai",
  },
  {
    id: "x-sequence",
    title: "Build two smaller wins before the top-scoring epic",
    project: "X (Twitter) growth study",
    source: "study",
    kind: "Prioritization",
    product:
      "The highest RICE score belonged to a feed redesign needing 8 months of ML retraining. Two onboarding epics scored lower but compounded into a stronger new-user base sooner.",
    engineering:
      "The two onboarding epics needed 6 person-months combined and carried the highest confidence, against 8 months of model work for the feed.",
    cost: "Delaying the single highest-scoring initiative.",
    evidence: "RICE scoring across reach, impact, confidence and effort for all four epics.",
    result: "A sequenced build order instead of a flat ranked list.",
    href: "/case-studies/twitter-aarrr",
  },
  {
    id: "eduai-privacy",
    title: "Privacy by default, personalisation by consent",
    project: "EduAI PRD",
    source: "study",
    kind: "Scope",
    product:
      "Users share career goals on a learning platform, so trust is a differentiator. Broad tracking is also a compliance risk under GDPR and India's DPDP Act.",
    engineering:
      "Only the onboarding quiz is collected by default. Behavioural signals and cross-device sync are opt-in tiers.",
    cost: "Less accurate recommendations at sign-up.",
    evidence: "Duolingo and Peloton show stated preferences can drive engagement without invasive tracking.",
    result: "A three-tier consent model written into the PRD itself.",
    href: "/case-studies/eduai",
  },
  {
    id: "vitafit-gates",
    title: "Gate each rollout phase on a metric, not a date",
    project: "VitaFit PRD",
    source: "study",
    kind: "Validation",
    product:
      "Day-30 retention sat at 14% against a 22% category benchmark. A phased rollout with A/B tests shows which feature actually moves it.",
    engineering:
      "Four phases from 25 beta users to full rollout, each with an explicit pass condition such as +8 points on Day-7 retention.",
    cost: "A slower path to general availability.",
    evidence: "Phase criteria tied to the PRD's retention targets.",
    result: "A rollout plan that stops itself when a feature does not work.",
    href: "/case-studies/vitafit",
  },
];

export const featuredDecisionIds = ["quill-gates", "stratum-parallel"];
