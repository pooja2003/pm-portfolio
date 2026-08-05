import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { caseStudies } from "@/lib/data/caseStudies";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) return {};
  return {
    title: study.name,
    description: study.oneLiner,
    openGraph: { title: study.name, description: study.oneLiner },
  };
}

function Block({
  label,
  color = "text-accent",
  children,
}: {
  label: string;
  color?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-line py-9 first:border-t-0 first:pt-0">
      <p className={`font-mono text-xs uppercase tracking-[0.2em] ${color}`}>
        {label}
      </p>
      <div className="mt-4 max-w-2xl">{children}</div>
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-base leading-relaxed text-muted">
      {items.map((d) => (
        <li key={d} className="flex gap-2">
          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-2" />
          {d}
        </li>
      ))}
    </ul>
  );
}

export default async function CaseStudyDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();

  return (
    <article className="py-16 sm:py-20">
      <Container>
        <Reveal>
          <Link
            href="/#case-studies"
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to case studies
          </Link>

          <p className="mt-8 font-mono text-xs uppercase tracking-wide text-accent">
            {study.skillTag}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            {study.name}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-muted">
            {study.oneLiner}
          </p>
          <p className="mt-4 font-mono text-xs text-muted-2">
            {study.program}
          </p>

          {study.credit && (
            <div className="mt-6 max-w-2xl rounded-xl border border-metric-amber/30 bg-metric-amber/[0.06] p-5 text-sm leading-relaxed text-muted">
              {study.credit}
            </div>
          )}
        </Reveal>

        <div className="mt-10">
          {study.context && (
            <Reveal>
              <Block label="Context">
                <List items={study.context} />
              </Block>
            </Reveal>
          )}
          {study.problem && (
            <Reveal delay={0.04}>
              <Block label="Problem">
                <List items={study.problem} />
              </Block>
            </Reveal>
          )}
          {study.users && (
            <Reveal delay={0.08}>
              <Block label="Users">
                <List items={study.users} />
              </Block>
            </Reveal>
          )}
          {study.research && (
            <Reveal delay={0.1}>
              <Block label="Research / Evidence">
                <List items={study.research} />
              </Block>
            </Reveal>
          )}
          {study.insights && (
            <Reveal delay={0.12}>
              <div className="border-t border-line py-9">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  Insights
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {study.insights.map((ins) => (
                    <div
                      key={ins.title}
                      className="rounded-xl border border-line bg-bg-raised p-5"
                    >
                      <p className="text-sm font-medium text-fg">
                        {ins.title}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {ins.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
          {study.productGoal && (
            <Reveal delay={0.14}>
              <Block label="Product Goal">
                <p className="text-base leading-relaxed text-muted">
                  {study.productGoal}
                </p>
              </Block>
            </Reveal>
          )}
          {study.prioritization && (
            <Reveal delay={0.16}>
              <Block label="Prioritization">
                <List items={study.prioritization} />
              </Block>
            </Reveal>
          )}
          {study.solution && (
            <Reveal delay={0.18}>
              <div className="border-t border-line py-9">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  Solution
                </p>
                <div className="mt-4 space-y-4">
                  {study.solution.map((s) => (
                    <div
                      key={s.title}
                      className="rounded-xl border border-line bg-bg-raised p-5"
                    >
                      <p className="text-sm font-medium text-fg">
                        {s.title}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {s.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
          {study.tradeoffs && study.tradeoffs.length > 0 && (
            <Reveal delay={0.2}>
              <div className="border-t border-line py-9">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-metric-rose">
                  Tradeoffs
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {study.tradeoffs.map((t) => (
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
          {study.metrics && (
            <Reveal delay={0.22}>
              <div className="border-t border-line py-9">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-metric-green">
                  Metrics
                </p>
                <div className="mt-4 grid gap-6 sm:grid-cols-3">
                  {study.metrics.map((m) => (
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
          {study.outcome && (
            <Reveal delay={0.24}>
              <Block label="Outcome">
                <List items={study.outcome} />
              </Block>
            </Reveal>
          )}
          {study.nextSteps && (
            <Reveal delay={0.26}>
              <Block label="What I'd do next">
                <List items={study.nextSteps} />
              </Block>
            </Reveal>
          )}
        </div>
      </Container>
    </article>
  );
}
