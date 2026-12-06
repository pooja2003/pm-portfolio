import type { DecisionRecord } from "@/lib/types";

/**
 * One decision, written out in full: the reason, the build, what it cost, what backs it, what it produced.
 * Both reasons are always visible. A reader skimming a case study should never have to click to see half of it.
 */
export default function DecisionRecordCard({ record: r }: { record: DecisionRecord }) {
  const rows: [string, string, boolean?][] = [
    ["Why", r.product],
    ["How", r.engineering],
    ["Cost", r.cost],
    ["Evidence", r.evidence],
    ["Result", r.result, true],
  ];

  return (
    <figure className="border border-rule-strong bg-card shadow-[0_1px_0_rgba(23,24,28,0.04),0_18px_40px_-28px_rgba(23,24,28,0.35)]">
      <div className="flex items-center justify-between gap-3 border-b border-rule px-5 py-3">
        <p className="label text-ink">{r.kind}</p>
        <p className={`label whitespace-nowrap ${r.source === "shipped" ? "text-ok" : "text-muted"}`}>
          {r.source === "shipped" ? "● Shipped" : "○ Practice study"}
        </p>
      </div>

      <div className="px-5 py-6 sm:px-6">
        <h3 className="text-[1.35rem] font-semibold leading-[1.2] tracking-[-0.02em] text-balance">{r.title}</h3>

        <dl className="mt-5 divide-y divide-rule border-t border-rule text-[0.95rem]">
          {rows.map(([k, v, strong]) => (
            <div key={k} className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[5.5rem_1fr] sm:gap-3">
              <dt className={`label pt-0.5 ${strong ? "text-mark" : "text-muted"}`}>{k}</dt>
              <dd className={`leading-relaxed text-pretty ${strong ? "font-medium text-ink" : "text-ink-soft"}`}>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </figure>
  );
}
