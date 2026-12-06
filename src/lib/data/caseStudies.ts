import { CaseStudy } from "@/lib/types";

export const caseStudies: CaseStudy[] = [
  {
    slug: "fireflies-closedloop",
    name: "Fireflies.ai: ClosedLoop",
    skillTag: "Capstone: research to prototype",
    program: "Capstone project, Airtribe AI-First PM course, evaluated by a jury",
    numbers: "Research was qualitative: conversations with users in distinct roles and teardowns of how commitments move after a meeting. The 45% North Star is a proposed target for month 14, not a result.",
    oneLiner:
      "Meeting tools already capture what was promised. I designed what happens next: getting commitments made in a meeting actually closed, without asking anyone to open a new app.",
    context: [
      "Fireflies.ai records, transcribes and summarises meetings. So does nearly every competitor: capturing notes and action items has become a commodity.",
      "The gap no one owns is what happens after the meeting. Commitments get written down, then quietly fail to get done, and nobody finds out until the next meeting.",
    ],
    research: [
      "Qualitative conversations with users in distinct roles, and behavioural teardowns of how a commitment travels after a meeting ends.",
      "Mapped the specific points where commitments fail, and a competitive scan of meeting-capture tools to confirm that resolution, not capture, was the open space.",
    ],
    insights: [
      { title: "Capture is solved. Closure is not.", detail: "Every serious competitor already records the meeting and lists action items. None of them closes the loop on whether those items got done." },
      { title: "A new app is the wrong answer", detail: "The people who owe the work already live in Slack and Jira. Anything that asks them to visit another tool to update a commitment adds friction to exactly the step that fails." },
    ],
    solution: [
      { title: "ClosedLoop", detail: "Invisible infrastructure across Fireflies, Slack and Jira. Commitment updates are captured where people already work, in a few taps, with no standalone app." },
      { title: "Commitment Clarity Gate", detail: "A check that a commitment is clear enough to track before it enters the loop, so the system follows real promises instead of vague intentions." },
    ],
    prioritization: [
      "Scored the ideas with a prioritisation framework, then overruled the scores where they ignored dependencies. The two winners need each other: ClosedLoop is the pipe, and the Clarity Gate decides what is worth sending through it.",
      "Go-to-market as a phased rollout by cohort, with a kill condition on every phase.",
    ],
    metrics: [
      { label: "North Star", value: "45% target", detail: "Two-sided resolution rate by month 14" },
      { label: "Guardrails", value: "Chase volume, decline rate", detail: "So resolution can't rise just by nagging people more" },
    ],
    outcome: [
      "Prototyped on Lovable and Replit, and presented to a jury.",
      "The jury's main gap: the go-to-market plan stops at the first rollout, with no acquisition or scaling plan behind it.",
    ],
    nextSteps: [
      "Write the acquisition and scaling plan beyond the first cohorts.",
      "Tighten the presentation: the jury scored the story and Q&A lowest of all six areas.",
    ],
  },
  {
    slug: "nykaa",
    name: "Nykaa",
    skillTag: "UX Research + Prioritization",
    program: "Individual assignment, Airtribe AI-First PM course",
    numbers: "Primary research: my own walkthrough of the app and website, plus two user interviews. Two interviews are a signal worth testing, not a finding about Nykaa's users.",
    oneLiner:
      "Audited Nykaa's app and desktop checkout as a real user, then let two outside interviews overturn my own first diagnosis.",
    context: [
      "Platform tested: Nykaa app (Android) and website (Chrome, desktop). Goal: find and buy a daily-use sunscreen. Method: a task-based walkthrough on both platforms, plus two structured user interviews.",
    ],
    users: [
      "Interviewee 1, 24, business analyst, app-only user. Dropped off from a moisturiser search after too many filters returned results that still felt random, and finished the purchase on Google instead.",
      "Interviewee 2, 25, software engineer, app-only user. Described wanting 'something like Netflix that just shows me what's relevant without asking me 10 questions first' after abandoning a face-wash search that returned around 200 results.",
    ],
    research: [
      "Walked the full purchase flow on both platforms side by side: home, search, category filters, product card, size selection, bag, checkout.",
      "The app and website share the same catalog and backend, but felt like different products: the app read as clean and premium, the website as visually cluttered with disproportionate product cards and heavy text density.",
    ],
    insights: [
      { title: "Good UX is invisible, bad UX becomes background noise", detail: "The in-context size-selection pop-up and the pre-payment address/method confirmation overlay both work well enough that neither user mentioned them unprompted. They only surfaced under direct questioning." },
      { title: "Discovery, not visual polish, is the real drop-off cause", detail: "Both users independently converged on the same root issue despite different framing: one called it 'too many filters', the other 'information overload'. Neither is a visual-design problem. Both are a personalization gap." },
      { title: "Trust signals are already working", detail: "Reviews, product images, and the bag-page deal placement were praised by both users and should be preserved, not just replaced, in any redesign." },
    ],
    productGoal:
      "Reduce the cognitive load of product discovery and bring the desktop web experience to parity with the app.",
    solution: [
      { title: "AI-led 'Recommended for You' feed", detail: "A mid-scroll section powered by purchase and browsing history, so a first-time category search doesn't force the user through a stack of manual filters before seeing a relevant product." },
      { title: "Desktop UI parity pass", detail: "Reduce product card size and text density on web to match the app's whitespace discipline; the underlying catalog is identical, so the gap is presentation, not data." },
    ],
    outcome: [
      "The app experience is significantly stronger than the desktop website. The platform needs UI parity, not two different design languages for the same catalog.",
      "Personalised discovery is the strongest hypothesis: both interviewees raised it without prompting. With two interviews, the next step is to test it at scale, not to build it.",
      "Existing trust signals (reviews, size clarity, checkout confirmation) are already working and should be preserved in any redesign.",
    ],
  },
  {
    slug: "uber-pickup",
    name: "Uber Pickup Experience",
    skillTag: "User Research",
    program: "Individual assignment, Airtribe AI-First PM course",
    numbers: "Primary research: rider interviews and a competitor feature scan. Quotes are from those interviews. Distances, fares and thresholds in the proposals are design choices, not measured data.",
    oneLiner:
      "Interviewed riders on the gap between booking and pickup, then reframed three isolated complaints into one trust problem.",
    context: [
      "Research goal: understand the real friction between confirming a booking and the driver physically arriving (information gaps, navigation confusion, identification challenges and pricing surprises) in dense Indian cities such as Mumbai, Delhi, Bengaluru, Hyderabad and Pune.",
    ],
    users: [
      "Riders who default to opening Google Maps in parallel because 'Uber's map doesn't really tell me if there's a jam or what's happening.'",
      "Riders in congested pickup zones comparing license plates across multiple identical white sedans: 'I was comparing plates with everyone and still got in the wrong one initially.'",
      "Riders who switched to the metro after a fare came in ₹60 over the estimate: 'It felt like I was cheated. Rapido doesn't do this.'",
    ],
    research: [
      "Six structured interview questions walking riders through their last trip, plus a competitive scan of Uber, Ola, Rapido, Lyft, Grab, and DiDi on real-time traffic, route-deviation alerts, car ID features, and price guarantees.",
      "Rapido stood out because riders named it unprompted, for a price that did not change after booking.",
    ],
    insights: [
      { title: "Bring the real world into the app", detail: "Riders experienced Uber's in-app map as a simplified model of reality: they could not see traffic or road closures, or why a driver changed route. So they left the app to check Google Maps." },
      { title: "Make identification effortless, not effortful", detail: "Matching a license plate in a crowd, at night, among identical cars, is a poor UX primitive. Visual and directional cues would work regardless of lighting or plate visibility." },
      { title: "Make price a promise, not an estimate", detail: "The gap between 'estimate' and 'final fare' is a trust gap, not a pricing-policy detail, and it's the single reason some riders default to a competitor." },
    ],
    solution: [
      { title: "Live traffic layer + route-deviation alerts", detail: "Real-time traffic overlay on the tracking screen; when a driver deviates, a contextual notification explains why and shows the updated ETA, closing the reason riders open Google Maps." },
      { title: "Smart Car Finder", detail: "Inside 300m, the tracking screen switches to a directional arrow, live distance countdown, and an optional in-app horn signal, removing plate-matching entirely." },
      { title: "Upfront price lock for standard conditions", detail: "For predictable, non-surge, under-15km routes, a locked price at booking, directly answering Rapido's differentiator instead of ceding it." },
    ],
    outcome: [
      "Three research-grounded product ideas, each traced to a specific, quoted user complaint rather than a generic 'improve the map' brief.",
    ],
  },
  {
    slug: "amazon-checkout",
    name: "Amazon Checkout",
    skillTag: "UX Heuristics + Conversion",
    program: "Individual assignment, Airtribe AI-First PM course",
    numbers: "Expert review: the six issues come from my own walkthrough, and severity is my rating. The 70% abandonment figure is public data from Baymard Institute, an average across 50 studies, not Amazon's own rate.",
    oneLiner:
      "Mapped six real friction points in Amazon's checkout to Nielsen's heuristics and named UX laws, then scored severity instead of just listing complaints.",
    context: [
      "Why Amazon checkout: across the industry, about 70% of online carts are abandoned before purchase (Baymard Institute, average of 50 studies). Amazon's flow is the one most others copy, so its gaps are worth naming.",
      "Flow evaluated: Cart Review → Address Selection → Delivery Options → Payment Method → Order Summary & Place Order.",
    ],
    research: [
      "Six usability issues identified and mapped to a specific Nielsen heuristic and UX law each: up to a dozen payment options shown at once (Hick's Law), no checkout progress indicator (Jakob's Law), delivery date buried below scroll (Fitts's Law), unlabelled address cards forcing recall over recognition (Jakob's Law), uniform form fields with no visual entry point (Fitts's Law), and price deltas between cart and final summary shown without explanation (Peak-End Rule).",
    ],
    insights: [
      { title: "The checkout is fast for repeat users, expensive for new ones", detail: "Every identified issue disproportionately taxes first-time or infrequent buyers. Repeat users have already built a mental model that papers over the missing progress indicator and unlabelled addresses." },
      { title: "The highest-severity issues cluster at the choice and the ending", detail: "Payment-option overload (Hick's Law) and the unexplained final price delta (Peak-End Rule) rated High severity, consistent with the Peak-End Rule's claim that people judge a flow disproportionately by its last moment." },
    ],
    solution: [
      { title: "3-step progress bar", detail: "Address → Payment → Review, each step tappable to go back without losing entered data, which fixes the Jakob's Law violation." },
      { title: "Collapse payment options into smart sections", detail: "Default to the last-used method with a 'Change' link; collapse the rest behind labelled sections, so the first screen shows one choice instead of a dozen." },
      { title: "Label saved addresses, pre-select the last used", detail: "Home / Work / Other labels plus a map-pin thumbnail, shifting the task from recall to recognition." },
      { title: "Persistent price breakdown with change alerts", detail: "Items + delivery + taxes = total, always visible; any change from the cart total gets a tooltip explaining why instead of a silent delta." },
    ],
    metrics: [
      { label: "Issues I rated high severity", value: "4 of 6", detail: "Payment options, progress indicator, address labels, price transparency" },
    ],
    outcome: [
      "These are not cosmetic fixes. Reducing choice overload at payment, restoring the progress mental model, and preventing end-of-flow trust damage are conversion-rate levers, prioritized by severity rather than by ease of implementation.",
    ],
  },
  {
    slug: "vitafit",
    name: "VitaFit: StreakFit Initiative",
    skillTag: "End-to-End PRD",
    program: "Individual assignment, Airtribe AI-First PM course",
    numbers: "VitaFit is a case set by the course. Its baseline retention figures are my assumptions for the exercise, and every figure marked target is a proposal in the PRD.",
    oneLiner:
      "Wrote a full PRD for two gamification and community features for a fitness app that lost most new users within a month.",
    context: [
      "VitaFit's D7 retention sat at 38% and D30 at 14%: most people who tried a class were gone within a month. The app had no visible progress feedback, no social accountability, and no personal connection to instructors between sessions.",
    ],
    problem: [
      "Most fitness apps lose the large majority of new users within the first month. VitaFit had none of the usual counter-measures: no visible progress, no social accountability, no contact with instructors between classes.",
    ],
    users: [
      "Primary: working professionals 25–35, time-constrained, motivated by visible progress and social proof.",
      "Secondary: Gen Z college students, socially motivated, respond to leaderboards and streaks.",
      "Tertiary: beginners who need structure and instructor reassurance to build a sustainable habit.",
    ],
    solution: [
      { title: "FitTrack", detail: "A homescreen race-track/calorie-ring widget, AI meal-photo scanning against personalised calorie and protein targets, real-time AI form coaching during sessions, and XP/streaks/badges, designed to create a daily habit loop the user checks without a push notification." },
      { title: "Squad Goals", detail: "A session-group leaderboard scored on attendance, calorie compliance, and protein targets, plus a personalised instructor voice or text note after every class, the mechanism the PRD bets on most for retention." },
    ],
    prioritization: [
      "Phase 0 (Wk 1–2): internal team + 25 beta users, testing FitTrack core, gated on ≥60% daily widget engagement.",
      "Phase 1 (Wk 3–6): 10% rollout, XP + streaks A/B vs. control, gated on +8pp D7 retention.",
      "Phase 2 (Wk 7–10): 30% rollout + instructor cohort, Squad Goals leaderboard, gated on ≥30% leaderboard participation.",
      "Phase 3 (Wk 11–14): full rollout + AI form-coach opt-in beta, gated on ≥4.2/5 satisfaction.",
    ],
    metrics: [
      { label: "D7 retention", value: "38% → 52% target", detail: "Both features" },
      { label: "D30 retention", value: "14% → 26% target", detail: "Both features" },
      { label: "Sessions per user per week", value: "2.1 → 3.5 target", detail: "FitTrack" },
      { label: "Leaderboard participation", value: "≥40% of active users target", detail: "Squad Goals" },
      { label: "Instructor feedback response rate", value: "≥70% target", detail: "Squad Goals" },
    ],
    outcome: [
      "Full GA launch targeted for Week 16, gated behind four sequential success criteria rather than a single go/no-go date.",
    ],
  },
  {
    slug: "zomato",
    name: "Zomato",
    skillTag: "Funnel & Cohort Analysis",
    program: "Individual assignment, Airtribe AI-First PM course",
    numbers: "Zomato does not publish its funnel. Every stage and cohort figure here is an estimate built for the exercise, and every figure marked target is a proposal.",
    oneLiner:
      "Modelled Zomato's delivery funnel from app open to repeat order, then designed one intervention for each of four user cohorts.",
    context: [
      "Full journey mapped: App Open → Restaurant Discovery → Menu View → Cart Creation → Checkout → Order Placed → Delivered → Repeat Order (30 days), with a conversion rate and primary drop-off reason at every stage.",
    ],
    research: [
      "In the model, about 15 of every 100 users who open the app complete a delivered order, and about 6 reorder within 30 days. The two steepest losses are Discovery → Menu View, driven by choice overload and low-rated restaurants surfacing early, and the repeat stage, where most first orders have no follow-up hook.",
      "Four cohorts defined by ordering behaviour: New Users (0–7 days, D30 = 9%), Discount-Driven Users (~30% of orders, churn spikes 3x when promotions end), High-Frequency Users (≥8 orders/month, 40% of GMV, but churn clusters around a single bad delivery), and Low-Frequency/Lapsed Users (35% of registered users, 14% re-activation after 30-day dormancy).",
    ],
    insights: [
      { title: "New users churn before they ever get a second data point", detail: "No order history means no personalisation, so the first delivery experience becomes the permanent impression: any delay causes disproportionate, permanent churn." },
      { title: "Discount-driven users have no brand relationship", detail: "They perceive Zomato as a coupon marketplace, not a platform, and switch to whichever competitor has the better active offer that day." },
      { title: "Power users are the most fragile, not the most loyal", detail: "High-frequency users show the strongest D90 retention overall, but a single bad delivery experience causes outsized churn in exactly the cohort contributing 40% of GMV." },
    ],
    solution: [
      { title: "Personalised discovery feed", detail: "Targets the Discovery → Menu View stage directly, with that stage's conversion as its success metric." },
      { title: "'First Week Pack' for new users", detail: "3 personalised restaurant suggestions from an onboarding quiz plus a guaranteed 20-minute SLA for the first 3 orders, targeting Week-1 order completion of ≥65%." },
      { title: "ZomatoPro loyalty tier", detail: "Replaces random coupons with predictable, paid benefits, targeting ≥15% of the discount cohort converting within 60 days." },
      { title: "Zomato VIP status", detail: "Auto-assigned at 8+ orders/month with priority queue and a dedicated support channel, targeting D90 retention of ≥82% for that cohort, up from 71%." },
      { title: "'We Miss You' re-engagement flow", detail: "Triggered at day 21 of inactivity with a personalised comeback offer, targeting 30-day re-activation of ≥28%, up from 14%." },
    ],
    metrics: [
      { label: "North Star Metric", value: "Weekly Active Orderers (WAO)", detail: "Unique users completing ≥1 delivered order in a rolling 7-day window" },
      { label: "Reorder within 30 days", value: "~6 of 100", detail: "Modelled estimate, not Zomato data" },
    ],
    outcome: [
      "Every proposed solution is tied to a specific funnel stage or cohort, with its own north star, input/output metrics, and a leading and lagging indicator, not a general 'improve retention' initiative.",
    ],
  },
  {
    slug: "b2b-saas-onboarding",
    name: "Employee Onboarding & IT Access Platform",
    skillTag: "Product Strategy + GTM",
    program: "Individual assignment (simulated first-PM role), Airtribe AI-First PM course",
    numbers: "The market size is my own top-down estimate from stated assumptions, not a cited figure. Pricing, time-to-value and timeline figures are proposals.",
    oneLiner:
      "Wrote a 3-year land-and-expand strategy for a B2B onboarding SaaS, starting from one narrow use case an IT Manager could approve without procurement.",
    context: [
      "Target beachhead: tech/SaaS/fintech/D2C startups, 50–250 employees, Series A or B, hiring 5+ people a month, still running onboarding on spreadsheets and Slack DMs: no legacy system to displace, and a buyer who can decide in days, not quarters.",
    ],
    problem: [
      "Onboarding is fragmented across HR, IT, Finance, and Legal with no single owner, no standardisation between hires, and a compliance blind spot that turns a SOC 2 or ISO audit into a multi-day fire drill.",
      "The cost is real but invisible, because it is spread across three teams: an engineer waiting days for GitHub access, an IT manager provisioning accounts by hand, an audit that turns into a scramble for access records.",
    ],
    research: [
      "Market sizing, top-down: an assumed 40,000–60,000 companies in the target profile, about 120 employees each, at $10–15 per employee per month. That gives roughly $0.6–1.3B in annual revenue as the serviceable market, an estimate to pressure-test, not a cited number.",
    ],
    productGoal:
      "Land on one painful, demoable use case an individual buyer can approve alone, then expand into the system of record for onboarding, compliance, and offboarding as the account grows.",
    prioritization: [
      "Land (2025): tech startups 50–250 employees, entry use case = automated software access provisioning (Google Workspace, Slack, GitHub, Jira), free for the first 10 onboardings, time-to-value inside 48 hours, with with a target of compressing a multi-hour manual setup to minutes.",
      "Expand (2026): mid-market 250–1000, triggered by company growth, a new team's pain (Finance wants expense-tool automation, Security wants hardware tracking), or compliance pressure (SOC 2 / ISO 27001 audit needs access logs the platform already has).",
      "Scale (2027): enterprise 1000+, buyer shifts to CHRO/CIO, revenue model shifts to enterprise contracts, driven by compliance pressure and M&A due diligence needs.",
    ],
    solution: [
      { title: "Workflow & data moat", detail: "Every startup builds custom role-based workflows; aggregated, anonymised benchmarks (for example, which tools designers usually get on day one) become a feature no competitor can replicate without the same usage scale." },
      { title: "Integration moat", detail: "Deep integrations with Google Workspace, Microsoft 365, Slack, GitHub, Jira, Okta, BambooHR, Darwinbox, Razorpay, and AWS IAM. Switching means rebuilding data pipelines, not just replacing a UI." },
      { title: "Internal network effect", detail: "As HR, IT, Finance, and Security all adopt the platform, no single team will switch to a tool that breaks the others' workflow." },
      { title: "Scale-up loyalty", detail: "A startup that onboards its first 50 employees on the platform won't re-platform at 500: institutional memory and audit trail are embedded, creating a natural expansion-revenue path with no added sales cost." },
    ],
    metrics: [
      { label: "Serviceable market", value: "~$0.6–1.3B / year", detail: "My estimate: 40,000–60,000 companies × 120 seats × $10–15 a month" },
      { label: "Entry pricing", value: "$10–15 / employee / month", detail: "Proposed price point" },
      { label: "Time to first value", value: "< 48 hours target", detail: "First automated onboarding after setup" },
    ],
    outcome: [
      "A 3-year strategic summary mapping segment, core use case, buyer, revenue model, and moat across Land / Expand / Scale, not just a single go-to-market motion for year one.",
    ],
  },
  {
    slug: "eduai",
    name: "EduAI: Learning Recommendation System",
    skillTag: "PRD + System Design",
    program: "Individual assignment, Airtribe AI-First PM course",
    numbers: "EduAI is a case set by the course. Its baselines are my assumptions for the exercise, and every figure marked target is a proposal.",
    oneLiner:
      "Wrote a full PRD for a personalised learning platform, then made the privacy-vs-personalisation tradeoff an explicit product decision instead of an engineering afterthought.",
    context: [
      "Three personas: Learners (personalised recommendations, gamification, progress tracking), Instructors (content management, structured feedback, analytics), and Platform Admins (operations dashboard, enrollment management, algorithm configuration).",
    ],
    solution: [
      { title: "12 functional requirements across 3 user types", detail: "Including an ML-driven recommendation engine, a gamification engine with XP/streaks/leaderboards, a drag-and-drop CMS with scheduling, an adaptive quiz engine, and an admin algorithm configuration panel, each prioritised High/Medium/Low." },
      { title: "Full non-functional spec", detail: "Sub-200ms API response at p95, 10x traffic-spike scaling via Kubernetes auto-scaling, 99.9% uptime with multi-region failover, GDPR/DPDP compliance, WCAG 2.1 AA accessibility, and immutable audit logging on every admin action." },
    ],
    tradeoffs: [
      { decision: "Privacy by default, personalisation by consent", cost: "A progressive data-collection model: onboarding quiz always collected, in-session behavioural signals and cross-device sync opt-in only. This trades away some recommendation accuracy for regulatory compliance (GDPR, India's DPDP Act) and user trust as a deliberate competitive bet, citing Duolingo and Peloton as examples that explicit preferences can drive engagement without invasive tracking." },
    ],
    metrics: [
      { label: "User engagement (DAU/MAU)", value: "18% → 23% target", detail: "12-month objective" },
      { label: "Course completion rate", value: "22% → 29% target", detail: "12-month objective" },
      { label: "NPS/CSAT", value: "28 → 34 target", detail: "12-month objective" },
    ],
    outcome: [
      "A named, defensible tradeoff decision (privacy-by-default) sitting inside the PRD itself, not deferred to a later 'we'll figure out compliance' conversation, with a roadmap into Phase 4 AI-generated content and blockchain credential verification kept explicitly out of Day 1 scope.",
    ],
  },
  {
    slug: "twitter-aarrr",
    name: "X (Twitter): AARRR Growth Analysis",
    skillTag: "Growth + RICE Prioritization",
    program: "Individual assignment, Airtribe AI-First PM course",
    numbers: "X does not publish most of these numbers. Funnel rates are my estimates for the exercise, RICE inputs are my judgments, and the retention lift is a projection.",
    oneLiner:
      "Mapped X's full AARRR funnel, then RICE-scored four growth epics instead of pitching the flashiest one first.",
    context: [
      "Full AARRR funnel mapped with real platform moments and drop-off risks at each stage, with estimated rates for the exercise: Acquisition (~30% of installs complete sign-up), Activation (~40% reach an 'aha' moment), Retention (D7 ~35%, D30 ~22%), Revenue (ARPU ~$28/year), Referral (K-factor ~0.7).",
    ],
    research: [
      "Five gaps identified and severity-rated: a blank or irrelevant first feed kills the first impression (High), generic onboarding follow-recommendations ignore stated interests (High), the For You algorithm optimises for virality over satisfaction causing silent churn (Critical), X Premium's value proposition collapsed post-verification-controversy (Medium-High), and removed link-preview cards broke the external referral loop (Medium).",
    ],
    solution: [
      { title: "Smart Interest Graph Onboarding", detail: "Replace the 20-category picker with 50+ specific niches, surfacing 10 high-signal accounts and 5 trending threads immediately after the first follow, targeting a 'wow' moment within 90 seconds." },
      { title: "First Tweet Made Easy", detail: "A contextual, pre-filled prompt tied to a trending topic in the user's interest area after 5+ follows, converting lurkers into posters, on the hypothesis that posting once in week 1 makes a user far more likely to stay." },
      { title: "Satisfaction-Optimised Feed (SoFeed)", detail: "A one-tap satisfaction signal every 20 scrolled tweets, fed back into ranking alongside engagement signals, to demote high-engagement/low-satisfaction rage-bait." },
      { title: "Creator Growth Programme (X Creator+)", detail: "Lowers the monetization threshold from 5M impressions to 10K followers, aimed at keeping mid-tier creators who earn too little on X to stay." },
    ],
    prioritization: [
      "RICE-scored all four epics: E1 Smart Onboarding scored 5,100 (Reach 8M, Impact 3x, Confidence 85%, Effort 4 months), E3 SoFeed scored highest at 7,875 but needs 8 months of ML retraining, E2 First Tweet Flow scored 6,400 at only 2 months of effort, E4 Creator Growth scored lowest at 3,900 given monetization-prediction uncertainty.",
      "Build-first recommendation: E1 + E2 in parallel: both target Activation, cost the least combined effort (6 person-months), and have the highest confidence. E3 becomes the Q3 flagship once E1/E2 ship. E4 gets de-risked with a single-geography pilot before full rollout.",
    ],
    metrics: [
      { label: "Projected D7 retention lift", value: "+14 pts target", detail: "From E1 + E2 combined, 6 person-months of effort" },
      { label: "Highest RICE score", value: "7,875", detail: "E3 SoFeed, also the highest effort. Built third, on purpose" },
    ],
    outcome: [
      "A sequenced build order, not just a ranked feature list, that explicitly trades the highest-RICE-score epic (E3) for two lower-effort, higher-confidence epics first, because they compound.",
    ],
  },
  {
    slug: "zepto-aov",
    name: "Zepto: AOV Growth Strategy",
    skillTag: "Product Strategy + User Research",
    program: "Group assignment, Airtribe AI-First PM course",
    kind: "group",
    credit: "A team of three: Kumar Bhaskar, Swetha Ch and me. My part was Part 1, the user research and segmentation: survey design, the segmentation matrix and the qualitative interviews. The strategy and roadmap were joint work.",
    numbers: "Zepto does not publish its order value, and third-party estimates vary widely. The order values here were public estimates at the time of the assignment. Survey findings are the team's primary research. Every figure marked target is a proposal.",
    oneLiner:
      "A three-person team traced why Zepto's baskets are smaller than its rivals', from a primary survey through five prioritised product fixes.",
    context: [
      "Zepto's average order is widely reported to trail Blinkit's and Swiggy Instamart's, though estimates vary a lot by source. The team worked from an estimate of about ₹540, and estimated that a basket of about ₹650–700 was needed to cover the cost of each delivery.",
    ],
    research: [
      "Primary research: an 8-question survey plus qualitative interviews across three user types: the 'Hyper-Urgent Professional' who bypasses all browsing and adds a random item only to clear the free-delivery threshold, the 'Family Homemaker' who exclusively reorders from history and would buy larger family packs if they were suggested, and the 'Budget-Constrained Student' whose household coordinates carts to hit the free-delivery minimum exactly, then stops.",
      "Root-caused with a 5 Whys chain: small baskets → users stop at the free-delivery threshold → no incentive shown to continue → cart page lacks personalised next-item prompts → cross-sell logic is siloed by search category → product and design historically optimised for search speed over discovery.",
    ],
    insights: [
      { title: "The free-delivery tracker is an unintended stopping point", detail: "The interface celebrates hitting the threshold with no nudge toward the next value tier, reinforcing exactly the behaviour that caps AOV." },
      { title: "Zepto's efficiency is also its discovery problem", detail: "A search-first layout that beats physical retail on speed also strips out the impulse-aisle exposure a kirana store or supermarket provides for free." },
    ],
    solution: [
      { title: "Smart Threshold Upsell Engine", detail: "Reframes the 'free delivery unlocked' moment into 'add ₹75 more to unlock X' within ₹80–150 of the next tier, surfacing 3–4 personalised, low-cost items." },
      { title: "AI-Powered Predictive Cart", detail: "Pre-checkout nudge comparing the current cart to historical basket patterns, 'you usually buy these with your order', capped at 3 dismissible suggestions to stay assistive, not manipulative." },
      { title: "In-Cart 'Swap & Save'", detail: "Highlights the per-unit savings of upgrading a small pack to a family size at the basket-review screen." },
      { title: "Zepto Pass Tiered Rewards", detail: "Upgrades the subscription from a flat free-shipping tool into Bronze/Silver/Gold tiers linked to basket size, with coin-back rewards increasing at each tier." },
    ],
    prioritization: [
      "RICE-ranked: AI Predictive Cart MVP scored highest (42.5, 75% reach, 3-week effort) and leads Phase 1 alongside the Smart Threshold Upsell Engine (27.5). Swap & Save follows in Phase 2. Occasion Bundles and Zepto Pass Tiering are scheduled as mid-term and strategic scaling respectively, given lower reach or longer build time.",
    ],
    metrics: [
      { label: "AOV target (12 months)", value: "₹640–650", detail: "From an estimated ₹540 baseline" },
      { label: "Items per order", value: "4.2 → 5.5 target", detail: "Primary lever: recommendation + bundle features" },
      { label: "Non-grocery GMV mix", value: "15% → 22% target", detail: "Zepto Bloom, Zepto Post visibility" },
    ],
    outcome: [
      "A phased 30-week roadmap with an explicit operational risk register, capping upsell prompts at 3 per session to protect checkout speed, and auto-hiding bundles against real-time dark-store stock to avoid promising unavailable items.",
    ],
  },
];
