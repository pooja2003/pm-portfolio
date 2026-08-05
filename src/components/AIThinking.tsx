"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const flow = [
  {
    step: "User Problem",
    detail:
      "A multi-agent AI tool answering queries sequentially — response time scaling linearly with every extra agent a query touched.",
  },
  {
    step: "AI Opportunity",
    detail:
      "Most agents in the pipeline had no real data dependency on each other's output. Running them concurrently was technically possible; nobody had questioned why it wasn't the default.",
  },
  {
    step: "Product Decision",
    detail:
      "Parallelize independent agents, keep a sequential fallback for genuinely dependent ones — correctness never gets traded for speed.",
  },
  {
    step: "AI System",
    detail:
      "Rebuilt orchestration with concurrent agent execution, Redis-backed caching with a bounded TTL, capped per-agent retries, and restart-survivable state.",
  },
  {
    step: "Evaluation",
    detail:
      "Controlled benchmark: same 50 test queries, sequential baseline vs. parallel version, before public launch — not after.",
  },
  {
    step: "User Outcome",
    detail:
      "58% latency reduction versus the sequential baseline, shipped publicly at stratumai.streamlit.app.",
  },
];

const productSide = [
  "User problems",
  "UX",
  "Product metrics",
  "Adoption",
  "Evaluation",
  "Prioritization",
  "Business impact",
];

const aiSide = [
  "RAG",
  "LLMs",
  "Multi-agent systems",
  "Agentforce",
  "Prompt engineering",
  "Vector retrieval",
  "AI evaluation",
  "System architecture",
];

export default function AIThinking() {
  const [active, setActive] = useState(0);

  return (
    <section id="ai" className="border-b border-line py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Building at the Intersection of Product + AI"
          title="I understand both sides of an AI product, not just the model."
          description="Click a stage to see how it played out on StratumAI — the same loop I use to evaluate any AI product decision."
        />

        <Reveal delay={0.1} className="mt-14">
          <div className="scrollbar-thin flex gap-2 overflow-x-auto pb-2">
            {flow.map((f, i) => (
              <button
                key={f.step}
                onClick={() => setActive(i)}
                className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  active === i
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-line text-muted hover:border-line-strong hover:text-fg"
                }`}
              >
                <span className="font-mono text-xs text-muted-2">
                  0{i + 1}
                </span>
                {f.step}
              </button>
            ))}
          </div>

          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mt-6 rounded-2xl border border-line bg-bg-raised p-6 sm:p-8"
          >
            <p className="font-mono text-xs uppercase tracking-wide text-accent">
              {flow[active].step}
            </p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-fg">
              {flow[active].detail}
            </p>
          </motion.div>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          <Reveal delay={0.15} className="rounded-2xl border border-line bg-bg-raised p-6">
            <p className="font-mono text-xs uppercase tracking-wide text-muted-2">
              Product side
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {productSide.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-bg-raised-2 px-3 py-1 text-sm text-muted"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.2} className="rounded-2xl border border-line bg-bg-raised p-6">
            <p className="font-mono text-xs uppercase tracking-wide text-accent">
              AI side
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {aiSide.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-accent-soft px-3 py-1 text-sm text-accent"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
