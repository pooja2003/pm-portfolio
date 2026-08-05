export const experience = {
  company: "Exceller Tech",
  companyDescription: "Salesforce Consulting + Product Development",
  title: "Product Engineer — embedded in product discussions",
  location: "Mumbai, India",
  dates: "June 2024 – Present",
  framing:
    "Where I learned to ship products in the real world. I wasn't hired as a PM, but every deployment forced the same decisions a PM makes: what to build first, what tradeoff to accept, and how to tell a client's ambiguous ask apart from their actual problem.",
  metrics: [
    { label: "Concurrent users supported", value: "100k+", detail: "HOABL client CRM backbone, sub-second latency" },
    { label: "Manual process time cut", value: "up to 40%", detail: "Agentforce AI workflows" },
    { label: "Enterprise deployments owned solo", value: "6", detail: "Node.js + AWS Lambda, requirements through production" },
    { label: "Critical incidents across all 6", value: "0", detail: "" },
    { label: "Junior engineers mentored", value: "5", detail: "CI/CD and code-quality standards" },
  ],
  bullets: [
    "Owned end-to-end delivery of Salesforce Agentforce AI workflows for enterprise CRM clients. Translated ambiguous business requirements into production specs, cutting manual process time by up to 40%.",
    "Defined requirements and drove prioritization for a high-scale CRM backbone (HOABL client), supporting 100k+ concurrent users at sub-second latency.",
    "Sole owner of 6 enterprise integration deployments (Node.js + AWS Lambda) from requirements through production. Zero critical incidents across all 6 launches.",
    "Independently developed a Salesforce 2nd-Generation Managed Package (2GP) document-generation product from concept through build. Currently in Salesforce security review, the final gate before public listing on AppExchange.",
    "Mentored 5 junior engineers and drove CI/CD and code-quality standards, building the cross-functional trust that gets an engineer pulled into product conversations.",
    "Received Outstanding Performance Award (2024) for fastest feature-to-production turnaround on the team.",
  ],
  story: {
    ambiguous: "A client hands over a business requirement written for a sales conversation, not an engineering spec — 'automate document approvals' with no definition of who approves what, or what happens when an approval is rejected mid-chain.",
    decision: "I have to decide the product before I can build it: what's manual vs. automated on day one, what approval types exist, how versioning works when a template changes mid-flight.",
    execution: "Then I build it — Salesforce configuration, Apex, Lambda integrations, the works.",
    outcome: "Production deployment with the client's actual approval logic intact, not a generic workflow they have to bend around.",
  },
};
