import Link from "next/link";
import { decisions } from "@/lib/data/decisions";

/** Decisions from shipped work only: what was chosen, and what it cost. Coursework lives in its own section. */
export default function Decisions() {
  // Product-policy calls first, engineering calls after.
  const order = ["QuillStudio", "Batsmen's Den", "StratumAI"];
  const ordered = decisions
    .filter((d) => d.source === "shipped")
    .sort((a, b) => order.indexOf(a.project) - order.indexOf(b.project));

  return (
    <section id="decisions" aria-labelledby="decisions-title" className="px-4 py-[16vh] sm:px-6">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <h2 id="decisions-title" className="display text-[clamp(2.8rem,7.2vw,7.4rem)] md:col-span-8">
            Every call
            <br />
            has a <span className="accent text-[1.04em] font-normal">price.</span>
          </h2>
          <p className="max-w-[24rem] text-[1.05rem] leading-[1.5] text-ink-soft md:col-span-4 md:justify-self-end">
            From products in real use. For each one, what it cost, not just what it bought.
          </p>
        </div>

        <ol className="mt-16 border-t border-ink">
          {ordered.map((d, i) => (
            <li key={d.id} className="border-b border-rule">
              <Link
                href={d.href ?? "/#decisions"}
                className="group grid grid-cols-12 items-baseline gap-x-6 gap-y-2 py-7 transition-colors hover:bg-card sm:py-8"
              >
                <span className="tabular col-span-2 text-[0.85rem] text-muted sm:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <span className="col-span-10 sm:col-span-11 lg:col-span-6">
                  <span className="block text-[clamp(1.35rem,2.2vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.035em] transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-2">
                    {d.title}
                  </span>
                  <span className="mt-2 flex items-center gap-2 text-[0.85rem] text-muted">
                    <span className="rounded-full bg-ink px-2 py-0.5 text-[0.72rem] font-medium text-paper">Shipped</span>
                    {d.project}
                  </span>
                </span>
                <span className="col-span-10 col-start-3 text-[0.98rem] leading-[1.5] text-ink-soft sm:col-start-2 lg:col-span-4 lg:col-start-8">
                  <span className="text-muted">Cost: </span>
                  {d.cost}
                </span>
                <span
                  aria-hidden
                  className="hidden justify-self-end text-[1.2rem] text-muted transition-all duration-500 group-hover:translate-x-1 group-hover:text-mark lg:col-span-1 lg:block"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
