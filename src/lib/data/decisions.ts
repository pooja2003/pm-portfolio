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
    evidence: "Walked through real client approval scenarios with the company's PM and TPM before it was built.",
    result: "Shipped in the product that is now live with 10 clients.",
    href: "/work/quillstudio",
  },
  {
    id: "stratum-parallel",
    title: "Run independent agents in parallel",
    project: "StratumAI",
    source: "shipped",
    kind: "Tradeoff",
    product:
      "Every brief made people wait for three searches back to back. For a public tool, wait time decides whether anyone stays to read the result.",
    engineering:
      "The three research agents only need the company name, so they now run concurrently. The writer, which needs all three results, still runs after them.",
    cost: "Every brief now waits on the slowest agent, and one failed agent fails the whole brief.",
    evidence: "By design, not yet by measurement: a brief now waits for the slowest agent, not the sum of all three. The benchmark is the next step.",
    result: "Shorter waits for every brief, with no change to what the brief contains.",
    href: "/work/stratumai",
  },
  {
    id: "quill-cap",
    title: "Cap approvers at 4 per template",
    project: "QuillStudio",
    source: "shipped",
    kind: "Tradeoff",
    product:
      "Client approval processes rarely needed more than 4 people. An unlimited list would invite review by committee, and every template launch would move at the pace of its slowest reviewer.",
    engineering:
      "A hard limit of 4 approvers, enforced in both approval gates, keeps every approval chain short and traceable.",
    cost: "Clients with large legal teams must choose a smaller approval group.",
    evidence: "Client approval processes reviewed with the PM and TPM during design topped out at 4 approvers.",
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
    id: "bd-revenue",
    title: "Count revenue when the overs are bowled, not when the money lands",
    project: "Batsmen's Den",
    source: "shipped",
    kind: "Tradeoff",
    product:
      "A prepaid package is cash in hand before it is income. If the dashboard counted payments, a day of strong package sales would look like a great day at the ground even if nobody played. The owner needs to know what the ground earned today.",
    engineering:
      "On each session day the system books the smaller of what was collected and the value of the overs bowled. A ₹1,000, 40-over package books ₹750 on a 30-over day, and the last ₹250 when the final 10 are bowled.",
    cost: "Today's earnings and today's bank deposits are now different numbers, and the dashboard has to show both clearly.",
    evidence: "Checked against production: every rupee collected is booked exactly once, with two paise of rounding difference in total.",
    result: "A daily number that answers what the ground earned, not what it banked.",
    href: "/work/batsmens-den",
  },
  {
    id: "bd-debt",
    title: "Give a part-paid package's debt to exactly one booking",
    project: "Batsmen's Den",
    source: "shipped",
    kind: "Scope",
    product:
      "Machine sessions bill nothing on the day, because the overs were bought in advance. So when a package went out part-paid, the debt had no home on the calendar, and the operator handing over a lane couldn't see that the customer still owed money.",
    engineering:
      "The outstanding amount attaches to the first booking that drew from the package, then follows the reschedule chain to whichever booking is live now. One rule feeds the calendar badge, the booking page and the customer history.",
    cost: "The other sessions that drew on the package look settled when viewed on their own.",
    evidence: "Before the rule, the same ₹400 could appear on four bookings and inflate the day's total. Each time the three screens disagreed, it was this same bug.",
    result: "One debt, one place, the same number on every screen.",
    href: "/work/batsmens-den",
  },
  {
    id: "bd-pricing",
    title: "Put the student concession in the data, not on every screen",
    project: "Batsmen's Den",
    source: "shipped",
    kind: "Tradeoff",
    product:
      "The student price applies Monday to Friday, 7am to 6pm. Checking day and time on every screen means every new screen is another chance to get the price wrong.",
    engineering:
      "Pricing first decides which customer type applies: a student booking on Saturday evening is priced as Regular. Everything after that reads the price list for that type.",
    cost: "Every price lookup has to go through that first step. Nothing can read prices directly.",
    evidence: "When the concession moved from its own 20 and 50-over sizes to the standard 15 and 40, the booking form, the package list and the sale page all followed with no new conditions.",
    result: "The change also exposed a hidden bug: the old price list would have silently shown one of two prices once Student and Regular shared a size.",
    href: "/work/batsmens-den",
  },
];

export const featuredDecisionIds = ["quill-gates", "stratum-parallel"];
