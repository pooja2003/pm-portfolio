"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { DecisionRecord } from "@/lib/types";

type Lens = "product" | "engineering";

const lensLabel: Record<Lens, string> = {
  product: "Why it mattered",
  engineering: "How it was built",
};

/**
 * The site's signature element. One decision, read through two lenses:
 * the product reason and the engineering reality. Cost, evidence and result never change,
 * because a decision is only as good as what it cost and what it proved.
 */
export default function DecisionRecordCard({
  records,
  compact = false,
  showLink = true,
}: {
  records: DecisionRecord[];
  compact?: boolean;
  showLink?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [lens, setLens] = useState<Lens>("product");
  const uid = useId();
  const r = records[index];

  return (
    <figure className="border border-rule-strong bg-card shadow-[0_1px_0_rgba(23,24,28,0.04),0_18px_40px_-28px_rgba(23,24,28,0.35)]">
      <div className="flex items-center justify-between gap-3 border-b border-rule px-5 py-3">
        <p className="label text-muted">
          <span className="hidden sm:inline">
            Decision record <span className="text-rule-strong">/</span>{" "}
          </span>
          <span className="text-ink">{r.project}</span>
        </p>
        <p className={`label whitespace-nowrap ${r.source === "shipped" ? "text-ok" : "text-muted"}`}>
          {r.source === "shipped" ? "● Shipped" : "○ Practice study"}
        </p>
      </div>

      {records.length > 1 ? (
        <div className="flex border-b border-rule" role="group" aria-label="Choose a decision">
          {records.map((rec, i) => (
            <button
              key={rec.id}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={`flex-1 px-5 py-2.5 text-left text-[0.82rem] transition-colors ${
                i === index ? "bg-paper text-ink" : "text-muted hover:text-ink"
              } ${i > 0 ? "border-l border-rule" : ""}`}
            >
              {rec.project}
            </button>
          ))}
        </div>
      ) : null}

      <div className={compact ? "px-5 py-5" : "px-5 py-6 sm:px-6"}>
        <h3 className="font-serif text-[1.45rem] leading-[1.15] text-balance">{r.title}</h3>

        <div className="mt-5 inline-flex border border-rule-strong p-0.5" role="group" aria-label="Read this decision through a lens">
          {(Object.keys(lensLabel) as Lens[]).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={lens === l}
              aria-controls={`${uid}-lens`}
              onClick={() => setLens(l)}
              className={`px-3 py-1.5 text-[0.8rem] transition-colors ${
                lens === l ? "bg-ink text-paper" : "text-ink-soft hover:text-ink"
              }`}
            >
              {lensLabel[l]}
            </button>
          ))}
        </div>

        <p
          id={`${uid}-lens`}
          key={`${r.id}-${lens}`}
          aria-live="polite"
          className={`lens-swap mt-4 text-[0.98rem] leading-relaxed text-ink-soft text-pretty ${records.length > 1 ? "min-h-[6.5rem]" : ""}`}
        >
          {lens === "product" ? r.product : r.engineering}
        </p>

        <dl className="mt-5 divide-y divide-rule border-t border-rule text-[0.9rem]">
          <div className="grid grid-cols-[5.5rem_1fr] gap-3 py-2.5">
            <dt className="label pt-0.5 text-muted">Cost</dt>
            <dd className="text-ink-soft">{r.cost}</dd>
          </div>
          <div className="grid grid-cols-[5.5rem_1fr] gap-3 py-2.5">
            <dt className="label pt-0.5 text-muted">Evidence</dt>
            <dd className="text-ink-soft">{r.evidence}</dd>
          </div>
          <div className="grid grid-cols-[5.5rem_1fr] gap-3 py-2.5">
            <dt className="label pt-0.5 text-mark">Result</dt>
            <dd className="font-medium text-ink">{r.result}</dd>
          </div>
        </dl>

        {showLink && r.href ? (
          <Link href={r.href} className="link-ink mt-4 inline-block text-[0.88rem]">
            Read the full {r.source === "shipped" ? "case study" : "study"} →
          </Link>
        ) : null}
      </div>
    </figure>
  );
}
