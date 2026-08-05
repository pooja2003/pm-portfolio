"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { caseStudies } from "@/lib/data/caseStudies";

const ALL = "All";

export default function CaseStudies() {
  const categories = useMemo(() => {
    const set = new Set(caseStudies.map((c) => c.skillTag));
    return [ALL, ...Array.from(set)];
  }, []);
  const [active, setActive] = useState(ALL);

  const filtered =
    active === ALL
      ? caseStudies
      : caseStudies.filter((c) => c.skillTag === active);

  return (
    <section id="case-studies" className="border-b border-line py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Product Case Studies"
          title="Evidence of how I work, not course assignments."
          description="Independent product work from Airtribe's AI-First PM Program — UX research, product strategy, PRDs, and growth analytics, each framed around a specific PM skill."
        />

        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                active === c
                  ? "border-accent bg-accent-soft text-accent"
                  : "border-line text-muted hover:border-line-strong hover:text-fg"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.05}>
              <Link
                href={`/case-studies/${c.slug}`}
                className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-bg-raised p-6 transition-colors hover:border-line-strong"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wide text-accent">
                    {c.skillTag}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-fg">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {c.oneLiner}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-xs text-muted-2">{c.program}</span>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
