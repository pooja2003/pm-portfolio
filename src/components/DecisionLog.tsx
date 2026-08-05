"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { decisions } from "@/lib/data/decisions";

export default function DecisionLog() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-b border-line py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Product Decisions"
          title="I make decisions, not just deliverables."
          description="Every product artifact hides a moment where I picked one option over another and accepted the cost. Here are five of those moments, made explicit."
        />

        <div className="mt-14 space-y-3">
          {decisions.map((d, i) => {
            const isOpen = openIndex === i;
            return (
              <Reveal key={d.decision} delay={i * 0.05}>
                <div className="overflow-hidden rounded-2xl border border-line bg-bg-raised">
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left"
                  >
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wide text-muted-2">
                        Decision
                      </p>
                      <p className="mt-1 text-base font-medium text-fg sm:text-lg">
                        {d.decision}
                      </p>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-muted transition-transform ${
                        isOpen ? "rotate-180 text-accent" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="grid gap-5 border-t border-line px-6 pb-6 pt-5 sm:grid-cols-2">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wide text-muted-2">
                          Why
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {d.why}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wide text-metric-rose">
                          Tradeoff
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {d.tradeoff}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wide text-muted-2">
                          Evidence
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {d.evidence}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wide text-metric-green">
                          Result
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {d.result}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
