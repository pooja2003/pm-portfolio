import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { productWork } from "@/lib/data/productWork";

export function generateStaticParams() {
  return productWork.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = productWork.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.tagline,
    openGraph: { title: project.name, description: project.tagline },
  };
}

function Block({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-line py-10 first:border-t-0 first:pt-0">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {label}
      </p>
      <div className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
        {children}
      </div>
    </div>
  );
}

export default async function WorkDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = productWork.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article className="py-16 sm:py-20">
      <Container>
        <Reveal>
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to product work
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              {project.name}
            </h1>
            <span className="rounded-full border border-line-strong px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wide text-muted">
              {project.status}
            </span>
          </div>
          <p className="mt-3 max-w-2xl text-lg text-muted">
            {project.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 font-mono text-xs text-muted-2">
            <span>Role: {project.role}</span>
            <span>{project.timeframe}</span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-accent-soft px-2.5 py-1 text-xs text-accent"
              >
                {t}
              </span>
            ))}
          </div>

          {project.links && (
            <div className="mt-6 flex flex-wrap gap-4">
              {project.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  {l.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          )}
        </Reveal>

        <Reveal delay={0.1} className="mt-14 rounded-2xl border border-line bg-bg-raised p-6 sm:p-8">
          <div className="font-mono text-4xl font-semibold text-fg sm:text-5xl">
            {project.heroMetric.value}
          </div>
          <div className="mt-2 text-sm text-muted-2">
            {project.heroMetric.label}
            {project.heroMetric.detail ? ` — ${project.heroMetric.detail}` : ""}
          </div>
        </Reveal>

        {project.ndaNote && (
          <Reveal delay={0.15} className="mt-6 rounded-xl border border-metric-amber/30 bg-metric-amber/[0.06] p-5 text-sm leading-relaxed text-muted">
            {project.ndaNote}
          </Reveal>
        )}

        <div className="mt-8">
          <Reveal>
            <Block label="Problem">
              <p>{project.problem}</p>
            </Block>
          </Reveal>
          <Reveal delay={0.05}>
            <Block label="Insight">
              <p>{project.insight}</p>
            </Block>
          </Reveal>
          <Reveal delay={0.1}>
            <Block label="Product Decision">
              <p>{project.decision}</p>
            </Block>
          </Reveal>

          {project.discovery && project.discovery.length > 0 && (
            <Reveal delay={0.12}>
              <Block label="Discovery">
                <ul className="space-y-3">
                  {project.discovery.map((d) => (
                    <li key={d} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-2" />
                      {d}
                    </li>
                  ))}
                </ul>
              </Block>
            </Reveal>
          )}

          <Reveal delay={0.15}>
            <Block label="Solution">
              <ul className="space-y-3">
                {project.solution.map((s) => (
                  <li key={s} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {s}
                  </li>
                ))}
              </ul>
            </Block>
          </Reveal>

          {project.tradeoffs.length > 0 && (
            <Reveal delay={0.18}>
              <div className="border-t border-line py-10">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  Tradeoffs
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {project.tradeoffs.map((t) => (
                    <div
                      key={t.decision}
                      className="rounded-xl border border-line bg-bg-raised p-5"
                    >
                      <p className="text-sm font-medium text-fg">
                        {t.decision}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {t.cost}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          )}

          <Reveal delay={0.2}>
            <Block label="Validation">
              <p>{project.validation}</p>
            </Block>
          </Reveal>

          {project.outcome.length > 0 && (
            <Reveal delay={0.22}>
              <div className="border-t border-line py-10">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  Outcome
                </p>
                <div className="mt-4 grid gap-6 sm:grid-cols-3">
                  {project.outcome.map((m) => (
                    <div key={m.label}>
                      <div className="font-mono text-2xl font-semibold text-fg">
                        {m.value}
                      </div>
                      <div className="mt-1 text-sm text-muted-2">
                        {m.label}
                      </div>
                      {m.detail && (
                        <div className="mt-0.5 text-xs text-muted-2">
                          {m.detail}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          )}

          {project.launch && (
            <Reveal delay={0.25}>
              <Block label="Launch">
                <p>{project.launch}</p>
              </Block>
            </Reveal>
          )}

          {project.nextSteps && project.nextSteps.length > 0 && (
            <Reveal delay={0.28}>
              <Block label="What I'd do next">
                <ul className="space-y-3">
                  {project.nextSteps.map((n) => (
                    <li key={n} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-2" />
                      {n}
                    </li>
                  ))}
                </ul>
              </Block>
            </Reveal>
          )}
        </div>
      </Container>
    </article>
  );
}
