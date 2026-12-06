import { ReactNode } from "react";

export type MemoPart = { id: string; title: string; body: ReactNode };

/** A long-form case study laid out as a memo: contents rail on the left, numbered parts on the right. */
export default function Memo({ parts }: { parts: MemoPart[] }) {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
        <ol className="sticky top-28 space-y-2 border-l border-rule pl-4 text-[0.85rem]">
          {parts.map((p, i) => (
            <li key={p.id}>
              <a href={`#${p.id}`} className="group flex gap-2 text-muted hover:text-ink">
                <span className="label tabular pt-[0.15rem] text-[0.62rem] text-muted group-hover:text-mark">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {p.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="min-w-0 lg:col-span-9">
        {parts.map((p, i) => (
          <section key={p.id} id={p.id} aria-labelledby={`${p.id}-h`} className="scroll-mt-28 border-t border-rule py-12 first:border-t-ink first:pt-8">
            <p className="label tabular text-mark">{String(i + 1).padStart(2, "0")}</p>
            <h2 id={`${p.id}-h`} className="mt-2 text-[clamp(1.6rem,2.4vw,2.2rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
              {p.title}
            </h2>
            <div className="mt-6 text-[1.06rem] leading-[1.65] text-ink-soft [&>*:not(figure)]:max-w-[70ch]">{p.body}</div>
          </section>
        ))}
      </div>
    </div>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="relative pl-5 before:absolute before:left-0 before:top-[0.72em] before:h-px before:w-2.5 before:bg-mark">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function TradeoffTable({ rows }: { rows: { decision: string; cost: string }[] }) {
  return (
    <table className="w-full border-collapse text-left text-[0.95rem]">
      <thead>
        <tr className="border-b border-ink">
          <th scope="col" className="label w-[42%] pb-2 pr-4 font-normal text-muted">We chose</th>
          <th scope="col" className="label pb-2 font-normal text-muted">What it cost</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.decision} className="border-b border-rule align-top">
            <td className="py-3 pr-4 font-medium text-ink">{r.decision}</td>
            <td className="py-3 text-ink-soft">{r.cost}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function MetricRow({ items, note }: { items: { label: string; value: string; detail?: string }[]; note?: string }) {
  return (
    <div>
      <dl
        className="grid grid-cols-1 gap-px border border-rule bg-rule sm:[grid-template-columns:var(--cols)]"
        style={{ ["--cols" as string]: `repeat(${Math.min(items.length, 3)}, minmax(0, 1fr))` }}
      >
        {items.map((m) => (
          <div key={m.label} className="flex flex-col bg-paper p-4">
            <dt className="order-2 mt-1 text-[0.86rem] text-ink-soft">{m.label}</dt>
            <dd className="order-1 tabular text-[2rem] font-semibold leading-tight tracking-[-0.04em] text-ink">{m.value}</dd>
            {m.detail ? <dd className="order-3 mt-1 text-[0.8rem] text-muted">{m.detail}</dd> : null}
          </div>
        ))}
      </dl>
      {note ? <p className="mt-3 text-[0.82rem] text-muted">{note}</p> : null}
    </div>
  );
}
