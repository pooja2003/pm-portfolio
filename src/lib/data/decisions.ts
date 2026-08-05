import { Decision } from "@/lib/types";

export const decisions: Decision[] = [
  {
    decision: "Parallelize multi-agent execution instead of running agents sequentially.",
    why: "Response time was scaling linearly with the number of agents a query touched — sequential execution was the default only because it was the simplest way to write the first version.",
    tradeoff: "Higher orchestration complexity: Redis caching TTL, capped per-agent retry logic, and restart-survivable state all had to be built to make concurrency safe in a multi-user environment.",
    evidence: "Controlled benchmark of the same 50 test queries against both the sequential and parallel versions.",
    result: "58% latency reduction versus sequential execution, validated before public launch.",
  },
  {
    decision: "Split QuillStudio's approval into two independent gates — template-level and generated-document-level — instead of one combined switch.",
    why: "Legal wanted control over the template before anyone could generate from it; ops wanted control over specific outputs. Forcing both into a single approval toggle meant every client had to accept someone else's process.",
    tradeoff: "More configuration surface for admins to set up correctly, in exchange for not forcing a rigid one-size-fits-all approval model onto enterprise clients with different internal policies.",
    evidence: "Working sessions with the product manager and technical product manager against real client approval scenarios.",
    result: "A configurable two-gate model now in Salesforce security review, the final gate before AppExchange listing.",
  },
  {
    decision: "Privacy by default, personalisation by consent, on EduAI's recommendation engine.",
    why: "Deeper tracking produces more accurate recommendations, but GDPR and India's DPDP Act make broad data collection a compliance risk, and trust is a differentiator on a platform where users share career goals.",
    tradeoff: "Deliberately accepted less personalisation accuracy at signup — only explicit onboarding-quiz data is collected by default — in exchange for regulatory safety and user trust as a competitive bet.",
    evidence: "Duolingo and Peloton precedent: explicit gamification and stated preferences can drive strong engagement without invasive tracking.",
    result: "A progressive, three-tier consent model (explicit preferences → opt-in behavioural signals → opt-in cross-device sync) written directly into the PRD's trade-off analysis, not deferred to a later compliance review.",
  },
  {
    decision: "Cap QuillStudio's template approvers at 4 per template.",
    why: "Unbounded reviewer lists turn approval into an unaccountable committee and slow every template launch down to the pace of its slowest reviewer.",
    tradeoff: "Clients with larger legal or compliance teams have to designate a smaller approval subset rather than including everyone who wants visibility.",
    evidence: "Direct input from the product manager and technical product manager during template-type configuration design.",
    result: "A bounded, accountable review step built into both approval gates.",
  },
  {
    decision: "Build first — Smart Interest Graph Onboarding and First Tweet Made Easy — instead of the highest RICE-scored epic.",
    why: "SoFeed (the satisfaction-optimised feed algorithm) scored the highest RICE score at 7,875, but needed 8 months of ML retraining. The two onboarding epics scored lower individually but needed only 6 combined person-months and had the highest confidence.",
    tradeoff: "Delaying the single highest-scoring initiative in exchange for two lower-effort, higher-confidence wins that compound into a stronger new-user base before the expensive bet ships.",
    evidence: "RICE modelling across reach, impact, and confidence for all four proposed growth epics.",
    result: "A sequenced build order — E1 + E2 first, E3 as the Q3 flagship, E4 de-risked with a single-geography pilot — instead of a flat ranked feature list.",
  },
];
