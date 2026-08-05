import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { productWork } from "@/lib/data/productWork";

export default function ProductWork() {
  return (
    <section id="work" className="border-b border-line py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Selected Product Work"
          title="Products I've owned, not just specced."
          description="Three projects where I carried the problem from framing to a shipped, measured outcome — including one still in flight."
        />

        <div className="mt-14 grid gap-6">
          {productWork.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <Link
                href={`/work/${p.slug}`}
                className="group grid gap-6 rounded-2xl border border-line bg-bg-raised p-6 transition-colors hover:border-line-strong sm:grid-cols-[1fr_auto] sm:items-center sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl font-semibold text-fg sm:text-2xl">
                      {p.name}
                    </h3>
                    <span className="rounded-full border border-line-strong px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wide text-muted">
                      {p.status}
                    </span>
                  </div>
                  <p className="mt-2 max-w-xl text-muted">{p.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-accent-soft px-2.5 py-1 text-xs text-accent"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-6 sm:flex-col sm:items-end sm:justify-center sm:text-right">
                  <div>
                    <div className="font-mono text-3xl font-semibold text-fg">
                      {p.heroMetric.value}
                    </div>
                    <div className="max-w-[14rem] text-xs text-muted-2">
                      {p.heroMetric.label}
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
