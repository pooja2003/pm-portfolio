import { CaseStudy } from "@/lib/types";

export const caseStudies: CaseStudy[] = [
  {
    slug: "nykaa",
    name: "Nykaa",
    skillTag: "UX Research + Prioritization",
    program: "Independent UX audit — AI-First PM Program",
    oneLiner:
      "Audited Nykaa's app and desktop checkout as a real user, then let two outside interviews overturn my own first diagnosis.",
    context: [
      "Platform tested: Nykaa app (Android) and website (Chrome, desktop). Goal: find and buy a daily-use sunscreen. Method: a task-based walkthrough on both platforms, plus two structured user interviews.",
    ],
    users: [
      "Sanskruti, 24, Business Analyst — app-only user, dropped off from a moisturiser search after too many filters returned results that still felt random, and finished the purchase on Google instead.",
      "Rahul, 25, Software Engineer — app-only user, described wanting 'something like Netflix that just shows me what's relevant without asking me 10 questions first' after abandoning a face-wash search with 200 unfiltered results.",
    ],
    research: [
      "Walked the full purchase flow on both platforms side by side: home, search, category filters, product card, size selection, bag, checkout.",
      "The app and website share the same catalog and backend, but felt like different products — the app read as clean and premium, the website as visually cluttered with disproportionate product cards and heavy text density.",
    ],
    insights: [
      { title: "Good UX is invisible, bad UX becomes background noise", detail: "The in-context size-selection pop-up and the pre-payment address/method confirmation overlay both work well enough that neither user mentioned them unprompted — they only surfaced under direct questioning." },
      { title: "Discovery, not visual polish, is the real drop-off cause", detail: "Both users independently converged on the same root issue despite different framing: Sanskruti called it 'too many filters,' Rahul called it 'information overload.' Neither is a visual-design problem — both are a personalization gap." },
      { title: "Trust signals are already working", detail: "Reviews, product images, and the bag-page deal placement were praised by both users and should be preserved, not just replaced, in any redesign." },
    ],
    productGoal:
      "Reduce the cognitive load of product discovery and bring the desktop web experience to parity with the app.",
    solution: [
      { title: "AI-led 'Recommended for You' feed", detail: "A mid-scroll section powered by purchase and browsing history, so a first-time category search doesn't force the user through five manual filter selections before seeing a single product." },
      { title: "Desktop UI parity pass", detail: "Reduce product card size and text density on web to match the app's whitespace discipline; the underlying catalog is identical, so the gap is presentation, not data." },
    ],
    outcome: [
      "The app experience is significantly stronger than the desktop website — the platform needs UI parity, not two different design languages for the same catalog.",
      "AI-driven personalisation is the highest-impact missing feature, independently named by both interviewees without prompting.",
      "Existing trust signals (reviews, size clarity, checkout confirmation) are already working and should be preserved in any redesign.",
    ],
  },
  {
    slug: "uber-pickup",
    name: "Uber Pickup Experience",
    skillTag: "User Research",
    program: "Independent user research — AI-First PM Program",
    oneLiner:
      "Interviewed riders on the gap between booking and pickup, then reframed three isolated complaints into one trust problem.",
    context: [
      "Research goal: understand the real friction between confirming a booking and the driver physically arriving — information gaps, navigation confusion, identification challenges, and pricing surprises — in dense urban India (Mumbai, Delhi, Bengaluru, Hyderabad, Pune), where ~65–70% of ride volume happens.",
    ],
    users: [
      "Riders who default to opening Google Maps in parallel because 'Uber's map doesn't really tell me if there's a jam or what's happening.'",
      "Riders in congested pickup zones comparing license plates across multiple identical white sedans: 'I was comparing plates with everyone and still got in the wrong one initially.'",
      "Riders who switched to the metro after a fare came in ₹60 over the estimate: 'It felt like I was cheated. Rapido doesn't do this.'",
    ],
    research: [
      "Six structured interview questions walking riders through their last trip, plus a competitive scan of Uber, Ola, Rapido, Lyft, Grab, and DiDi on real-time traffic, route-deviation alerts, car ID features, and price guarantees.",
      "Rapido was the standout comparison point specifically because it locks price at booking — the one competitor riders named unprompted as solving a problem Uber doesn't.",
    ],
    insights: [
      { title: "Bring the real world into the app", detail: "Uber's in-app map is a simplified model of reality — no live traffic, no road-closure awareness, no explanation when a driver deviates. Users compensate by leaving the app entirely." },
      { title: "Make identification effortless, not effortful", detail: "Matching a license plate in a crowd, at night, among identical cars, is a poor UX primitive — visual and directional cues would work regardless of lighting or plate visibility." },
      { title: "Make price a promise, not an estimate", detail: "The gap between 'estimate' and 'final fare' is a trust gap, not a pricing-policy detail — and it's the single reason some riders default to a competitor." },
    ],
    solution: [
      { title: "Live traffic layer + route-deviation alerts", detail: "Real-time traffic overlay on the tracking screen; when a driver deviates, a contextual notification explains why and shows the updated ETA — closing the reason riders open Google Maps." },
      { title: "Smart Car Finder", detail: "Inside 300m, the tracking screen switches to a directional arrow, live distance countdown, and an optional in-app horn signal — removing plate-matching entirely." },
      { title: "Upfront price lock for standard conditions", detail: "For predictable, non-surge, under-15km routes, a locked price at booking — directly answering Rapido's differentiator instead of ceding it." },
    ],
    outcome: [
      "Three research-grounded product ideas, each traced to a specific, quoted user complaint rather than a generic 'improve the map' brief.",
    ],
  },
  {
    slug: "amazon-checkout",
    name: "Amazon Checkout",
    skillTag: "UX Heuristics + Conversion",
    program: "Independent UX evaluation — AI-First PM Program",
    oneLiner:
      "Mapped six real friction points in Amazon's checkout to Nielsen's heuristics and named UX laws, then scored severity instead of just listing complaints.",
    context: [
      "Why Amazon checkout: at 300M+ active users and a Baymard-estimated 70.19% cart abandonment rate industry-wide, a single friction point in this flow is worth billions. Evaluating an industry-standard flow is the point — it still has real gaps.",
      "Flow evaluated: Cart Review → Address Selection → Delivery Options → Payment Method → Order Summary & Place Order.",
    ],
    research: [
      "Six usability issues identified and mapped to a specific Nielsen heuristic and UX law each: 8–12 unranked payment options at once (Hick's Law), no checkout progress indicator (Jakob's Law), delivery date buried below scroll (Fitts's Law), unlabelled address cards forcing recall over recognition (Jakob's Law), uniform form fields with no visual entry point (Fitts's Law), and price deltas between cart and final summary shown without explanation (Peak-End Rule).",
    ],
    insights: [
      { title: "The checkout is fast for repeat users, expensive for new ones", detail: "Every identified issue disproportionately taxes first-time or infrequent buyers — repeat users have already built a mental model that papers over the missing progress indicator and unlabelled addresses." },
      { title: "The highest-severity issues cluster at the choice and the ending", detail: "Payment-option overload (Hick's Law) and the unexplained final price delta (Peak-End Rule) rated High severity — consistent with the Peak-End Rule's claim that people judge a flow disproportionately by its last moment." },
    ],
    solution: [
      { title: "3-step progress bar", detail: "Address → Payment → Review, each step tappable to go back without losing entered data — fixes the Jakob's Law violation." },
      { title: "Collapse payment options into smart sections", detail: "Default to the last-used method with a 'Change' link; collapse the rest behind labelled sections — cuts visible choices from 12 to 1." },
      { title: "Label saved addresses, pre-select the last used", detail: "Home / Work / Other labels plus a map-pin thumbnail, shifting the task from recall to recognition." },
      { title: "Persistent price breakdown with change alerts", detail: "Items + delivery + taxes = total, always visible; any change from the cart total gets a tooltip explaining why instead of a silent delta." },
    ],
    metrics: [
      { label: "High-severity issues identified", value: "4 of 6", detail: "Payment options, progress indicator, address labels, price transparency" },
    ],
    outcome: [
      "These are not cosmetic fixes — reducing choice overload at payment, restoring the progress mental model, and preventing end-of-flow trust damage are conversion-rate levers, prioritized by severity rather than by ease of implementation.",
    ],
  },
  {
    slug: "vitafit",
    name: "VitaFit — StreakFit Initiative",
    skillTag: "End-to-End PRD",
    program: "Independent PRD — AI-First PM Program",
    oneLiner:
      "Wrote a full PRD for two gamification and community features after VitaFit's Week-1 retention numbers came in well below category benchmark.",
    context: [
      "VitaFit's D7 retention sat at 38% and D30 at 14%, against a category benchmark of 22% D30 — with no visible progress feedback, no social accountability, and no personal connection to instructors between sessions.",
    ],
    problem: [
      "62% of fitness app users churn within 30 days (Sensor Tower, 2023); apps with social features retain 3x longer (Peloton internal data); AI food logging shows 2x retention over manual entry (MyFitnessPal cohort data). VitaFit had none of these mechanisms in place.",
    ],
    users: [
      "Primary: working professionals 25–35, time-constrained, motivated by visible progress and social proof.",
      "Secondary: Gen Z college students, socially motivated, respond to leaderboards and streaks.",
      "Tertiary: beginners who need structure and instructor reassurance to build a sustainable habit.",
    ],
    solution: [
      { title: "FitTrack", detail: "A homescreen race-track/calorie-ring widget, AI meal-photo scanning against personalised calorie and protein targets, real-time AI form coaching during sessions, and XP/streaks/badges — designed to create a daily habit loop the user checks without a push notification." },
      { title: "Squad Goals", detail: "A session-group leaderboard scored on attendance, calorie compliance, and protein targets, plus a personalised instructor voice or text note after every class — the single mechanism the PRD identifies as the strongest known retention driver in digital fitness." },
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
    program: "Independent product analytics — AI-First PM Program",
    oneLiner:
      "Traced Zomato's 7-stage delivery funnel down to a 6% D30 repeat rate, then built a targeted intervention for each of 4 user cohorts.",
    context: [
      "Full journey mapped: App Open → Restaurant Discovery → Menu View → Cart Creation → Checkout → Order Placed → Delivered → Repeat Order (30 days), with a conversion rate and primary drop-off reason at every stage.",
    ],
    research: [
      "Of 100 users who open the app, roughly 15 complete a delivered order and only 6 re-order within 30 days — the funnel's steepest relative loss is Discovery → Menu View (39% drop, driven by choice overload and low-rated restaurants surfacing early) and the D30 repeat stage (62% drop, driven by no post-delivery hook).",
      "Four cohorts defined by ordering behaviour: New Users (0–7 days, D30 = 9%), Discount-Driven Users (~30% of orders, churn spikes 3x when promotions end), High-Frequency Users (≥8 orders/month, 40% of GMV, but churn clusters around a single bad delivery), and Low-Frequency/Lapsed Users (35% of registered users, 14% re-activation after 30-day dormancy).",
    ],
    insights: [
      { title: "New users churn before they ever get a second data point", detail: "No order history means no personalisation, so the first delivery experience becomes the permanent impression — any delay causes disproportionate, permanent churn." },
      { title: "Discount-driven users have no brand relationship", detail: "They perceive Zomato as a coupon marketplace, not a platform, and switch to whichever competitor has the better active offer that day." },
      { title: "Power users are the most fragile, not the most loyal", detail: "High-frequency users show the strongest D90 retention overall, but a single bad delivery experience causes outsized churn in exactly the cohort contributing 40% of GMV." },
    ],
    solution: [
      { title: "Personalised discovery feed", detail: "Targets the Discovery → Menu View stage directly; North star is that conversion rate, 72% → 82%." },
      { title: "'First Week Pack' for new users", detail: "3 personalised restaurant suggestions from an onboarding quiz plus a guaranteed 20-minute SLA for the first 3 orders, targeting Week-1 order completion of ≥65%." },
      { title: "ZomatoPro loyalty tier", detail: "Replaces random coupons with predictable, paid benefits, targeting ≥15% of the discount cohort converting within 60 days." },
      { title: "Zomato VIP status", detail: "Auto-assigned at 8+ orders/month with priority queue and a dedicated support channel, targeting D90 retention of ≥82% for that cohort, up from 71%." },
      { title: "'We Miss You' re-engagement flow", detail: "Triggered at day 21 of inactivity with a personalised comeback offer, targeting 30-day re-activation of ≥28%, up from 14%." },
    ],
    metrics: [
      { label: "North Star Metric", value: "Weekly Active Orderers (WAO)", detail: "Unique users completing ≥1 delivered order in a rolling 7-day window" },
      { label: "D30 repeat order rate (current)", value: "6 of 100", detail: "Steepest relative loss in the funnel" },
    ],
    outcome: [
      "Every proposed solution is tied to a specific funnel stage or cohort, with its own north star, input/output metrics, and a leading and lagging indicator — not a general 'improve retention' initiative.",
    ],
  },
  {
    slug: "b2b-saas-onboarding",
    name: "Employee Onboarding & IT Access Platform",
    skillTag: "Product Strategy + GTM",
    program: "Independent product strategy (simulated First PM role) — AI-First PM Program",
    oneLiner:
      "Wrote a 3-year land-and-expand strategy for a B2B onboarding SaaS, starting from one narrow use case an IT Manager could approve without procurement.",
    context: [
      "Target beachhead: tech/SaaS/fintech/D2C startups, 50–250 employees, Series A or B, hiring 5+ people a month, still running onboarding on spreadsheets and Slack DMs — no legacy system to displace, and a buyer who can decide in days, not quarters.",
    ],
    problem: [
      "Onboarding is fragmented across HR, IT, Finance, and Legal with no single owner, no standardisation between hires, and a compliance blind spot that turns a SOC 2 or ISO audit into a multi-day fire drill.",
      "SHRM estimates poor onboarding costs $4,100 per employee in lost productivity and IT delays — $205,000/year in hidden cost for a 100-person startup hiring 50 people annually, mostly invisible because it's absorbed across three teams.",
    ],
    research: [
      "Market sizing: 100,000+ funded startups globally, ~40,000–60,000 in the target profile, at $10–15/employee/month against ~120 employees per company average — a $600M–$1B ARR serviceable market, with India's 110,000+ DPIIT-registered startups as a strong early geography.",
    ],
    productGoal:
      "Land on one painful, demoable use case an individual buyer can approve alone, then expand into the system of record for onboarding, compliance, and offboarding as the account grows.",
    prioritization: [
      "Land (2025): tech startups 50–250 employees, entry use case = automated software access provisioning (Google Workspace, Slack, GitHub, Jira), free for the first 10 onboardings, time-to-value inside 48 hours — the old 4-hour process compressed to 20 minutes.",
      "Expand (2026): mid-market 250–1000, triggered by company growth, a new team's pain (Finance wants expense-tool automation, Security wants hardware tracking), or compliance pressure (SOC 2 / ISO 27001 audit needs access logs the platform already has).",
      "Scale (2027): enterprise 1000+, buyer shifts to CHRO/CIO, revenue model shifts to enterprise contracts, driven by compliance pressure and M&A due diligence needs.",
    ],
    solution: [
      { title: "Workflow & data moat", detail: "Every startup builds custom role-based workflows; aggregated, anonymised benchmark data ('90% of Series B SaaS startups provision Figma on Day 1 for designers') becomes a feature no competitor can replicate without the same usage scale." },
      { title: "Integration moat", detail: "Deep integrations with Google Workspace, Microsoft 365, Slack, GitHub, Jira, Okta, BambooHR, Darwinbox, Razorpay, and AWS IAM — switching means rebuilding data pipelines, not just replacing a UI." },
      { title: "Internal network effect", detail: "As HR, IT, Finance, and Security all adopt the platform, no single team will switch to a tool that breaks the others' workflow." },
      { title: "Scale-up loyalty", detail: "A startup that onboards its first 50 employees on the platform won't re-platform at 500 — institutional memory and audit trail are embedded, creating a natural expansion-revenue path with no added sales cost." },
    ],
    metrics: [
      { label: "Serviceable market", value: "$600M–$1B ARR", detail: "40,000–60,000 target companies" },
      { label: "Entry pricing", value: "$10–15 / employee / month", detail: "Against $50–100/employee/month already spent on Slack, Notion, GitHub, Workspace" },
      { label: "Time to first value", value: "< 48 hours", detail: "First automated onboarding after setup" },
    ],
    outcome: [
      "A 3-year strategic summary mapping segment, core use case, buyer, revenue model, and moat across Land / Expand / Scale — not just a single go-to-market motion for year one.",
    ],
  },
  {
    slug: "eduai",
    name: "EduAI — Learning Recommendation System",
    skillTag: "PRD + System Design",
    program: "Independent PRD — AI-First PM Program",
    oneLiner:
      "Wrote a full PRD for a personalised learning platform, then made the privacy-vs-personalisation tradeoff an explicit product decision instead of an engineering afterthought.",
    context: [
      "Three personas: Learners (personalised recommendations, gamification, progress tracking), Instructors (content management, structured feedback, analytics), and Platform Admins (operations dashboard, enrollment management, algorithm configuration).",
    ],
    solution: [
      { title: "12 functional requirements across 3 user types", detail: "Including an ML-driven recommendation engine, a gamification engine with XP/streaks/leaderboards, a drag-and-drop CMS with scheduling, an adaptive quiz engine, and an admin algorithm configuration panel — each prioritised High/Medium/Low." },
      { title: "Full non-functional spec", detail: "Sub-200ms API response at p95, 10x traffic-spike scaling via Kubernetes auto-scaling, 99.9% uptime with multi-region failover, GDPR/DPDP compliance, WCAG 2.1 AA accessibility, and immutable audit logging on every admin action." },
    ],
    tradeoffs: [
      { decision: "Privacy by default, personalisation by consent", cost: "A progressive data-collection model — onboarding quiz always collected, in-session behavioural signals and cross-device sync opt-in only — trades away some recommendation accuracy for regulatory compliance (GDPR, India's DPDP Act) and user trust as a deliberate competitive bet, citing Duolingo and Peloton as proof that explicit preferences can drive engagement without invasive tracking." },
    ],
    metrics: [
      { label: "User engagement (DAU/MAU)", value: "18% → 23% target", detail: "12-month objective" },
      { label: "Course completion rate", value: "22% → 29% target", detail: "12-month objective" },
      { label: "NPS/CSAT", value: "28 → 34 target", detail: "12-month objective" },
    ],
    outcome: [
      "A named, defensible tradeoff decision (privacy-by-default) sitting inside the PRD itself, not deferred to a later 'we'll figure out compliance' conversation — with a roadmap into Phase 4 AI-generated content and blockchain credential verification kept explicitly out of Day 1 scope.",
    ],
  },
  {
    slug: "twitter-aarrr",
    name: "X (Twitter) — AARRR Growth Analysis",
    skillTag: "Growth + RICE Prioritization",
    program: "Independent growth analysis — AI-First PM Program",
    oneLiner:
      "Mapped X's full AARRR funnel, then RICE-scored four growth epics instead of pitching the flashiest one first.",
    context: [
      "Full AARRR funnel mapped with real platform moments and drop-off risks at each stage: Acquisition (~30% of installs complete sign-up), Activation (~40% reach an 'aha' moment), Retention (D7 ~35%, D30 ~22%), Revenue (ARPU ~$28/year), Referral (K-factor ~0.7).",
    ],
    research: [
      "Five gaps identified and severity-rated: a blank/irrelevant feed kills first impressions (High — <5% D7 retention for users who see no value in session one), generic onboarding follow-recommendations ignore stated interests (High), the For You algorithm optimises for virality over satisfaction causing silent churn (Critical), X Premium's value proposition collapsed post-verification-controversy (Medium-High), and removed link-preview cards broke the external referral loop (Medium).",
    ],
    solution: [
      { title: "Smart Interest Graph Onboarding", detail: "Replace the 20-category picker with 50+ specific niches, surfacing 10 high-signal accounts and 5 trending threads immediately after the first follow — targeting a 'wow' moment within 90 seconds." },
      { title: "First Tweet Made Easy", detail: "A contextual, pre-filled prompt tied to a trending topic in the user's interest area after 5+ follows, converting lurkers into posters — users who tweet once in Week 1 show 2x D30 retention." },
      { title: "Satisfaction-Optimised Feed (SoFeed)", detail: "A one-tap satisfaction signal every 20 scrolled tweets, fed back into ranking alongside engagement signals, to demote high-engagement/low-satisfaction rage-bait." },
      { title: "Creator Growth Programme (X Creator+)", detail: "Lowers the monetization threshold from 5M impressions to 10K followers, aimed at retaining mid-tier creators currently migrating to Substack." },
    ],
    prioritization: [
      "RICE-scored all four epics: E1 Smart Onboarding scored 5,100 (Reach 8M, Impact 3x, Confidence 85%, Effort 4 months), E3 SoFeed scored highest at 7,875 but needs 8 months of ML retraining, E2 First Tweet Flow scored 6,400 at only 2 months of effort, E4 Creator Growth scored lowest at 3,900 given monetization-prediction uncertainty.",
      "Build-first recommendation: E1 + E2 in parallel — both target Activation, cost the least combined effort (6 person-months), and have the highest confidence. E3 becomes the Q3 flagship once E1/E2 ship. E4 gets de-risked with a single-geography pilot before full rollout.",
    ],
    metrics: [
      { label: "Projected D7 retention lift", value: "28% → 42%", detail: "From E1 + E2 combined, 6 person-months of effort" },
      { label: "Highest RICE score", value: "7,875", detail: "E3 SoFeed — highest impact, also highest effort" },
    ],
    outcome: [
      "A sequenced build order — not just a ranked feature list — that explicitly trades the highest-RICE-score epic (E3) for two lower-effort, higher-confidence epics first, because they compound.",
    ],
  },
  {
    slug: "zepto-aov",
    name: "Zepto — AOV Growth Strategy",
    skillTag: "Product Strategy + User Research",
    program: "Group assignment — AI-First PM Program",
    credit: "Co-authored with Kumar Bhaskar and Swetha Ch. This summary reflects the team's joint analysis and deliverable; individual authorship of specific sections is not separable from the shared document.",
    oneLiner:
      "A 3-person team traced why Zepto's ₹540 average order lags Blinkit's ₹707, from a primary survey through five prioritized product fixes.",
    context: [
      "Zepto's AOV of ₹540 trails Swiggy Instamart (₹697) and Blinkit (₹707) by ₹120–167, against an estimated ₹35–45 per-delivery fulfilment cost that needs a ~₹650–700 basket to hit positive contribution margin.",
    ],
    research: [
      "Primary research: an 8-question survey plus qualitative interviews across three user types — the 'Hyper-Urgent Professional' who bypasses all browsing and adds a random item only to clear the free-delivery threshold, the 'Family Homemaker' who exclusively reorders from history and would buy larger family packs if they were suggested, and the 'Budget-Constrained Student' whose household coordinates carts to hit the free-delivery minimum exactly, then stops.",
      "Root-caused with a 5 Whys chain: small baskets → users stop at the free-delivery threshold → no incentive shown to continue → cart page lacks personalised next-item prompts → cross-sell logic is siloed by search category → product and design historically optimised for search speed over discovery.",
    ],
    insights: [
      { title: "The free-delivery tracker is an unintended stopping point", detail: "The interface celebrates hitting the threshold with no nudge toward the next value tier — reinforcing exactly the behaviour that caps AOV." },
      { title: "Zepto's efficiency is also its discovery problem", detail: "A search-first layout that beats physical retail on speed also strips out the impulse-aisle exposure a kirana store or supermarket provides for free." },
    ],
    solution: [
      { title: "Smart Threshold Upsell Engine", detail: "Reframes the 'free delivery unlocked' moment into 'add ₹75 more to unlock X' within ₹80–150 of the next tier, surfacing 3–4 personalised, low-cost items." },
      { title: "AI-Powered Predictive Cart", detail: "Pre-checkout nudge comparing the current cart to historical basket patterns — 'you usually buy these with your order' — capped at 3 dismissible suggestions to stay assistive, not manipulative." },
      { title: "In-Cart 'Swap & Save'", detail: "Highlights the per-unit savings of upgrading a small pack to a family size at the basket-review screen." },
      { title: "Zepto Pass Tiered Rewards", detail: "Upgrades the subscription from a flat free-shipping tool into Bronze/Silver/Gold tiers linked to basket size, with coin-back rewards increasing at each tier." },
    ],
    prioritization: [
      "RICE-ranked: AI Predictive Cart MVP scored highest (42.5, 75% reach, 3-week effort) and leads Phase 1 alongside the Smart Threshold Upsell Engine (27.5). Swap & Save follows in Phase 2. Occasion Bundles and Zepto Pass Tiering are scheduled as mid-term and strategic scaling respectively, given lower reach or longer build time.",
    ],
    metrics: [
      { label: "AOV target (12 months)", value: "₹640–650", detail: "From a ₹540 baseline, closing the gap with Blinkit from ₹167 to <₹60" },
      { label: "Items per order", value: "4.2 → 5.5 target", detail: "Primary lever: recommendation + bundle features" },
      { label: "Non-grocery GMV mix", value: "15% → 22% target", detail: "Zepto Bloom, Zepto Post visibility" },
    ],
    outcome: [
      "A phased 30-week roadmap with an explicit operational risk register — capping upsell prompts at 3 per session to protect checkout speed, and auto-hiding bundles against real-time dark-store stock to avoid promising unavailable items.",
    ],
  },
];
