import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import SiteFooter from "@/components/SiteFooter";
import Memo, { Bullets, MemoPart, MetricRow, TradeoffTable } from "@/components/Memo";
import { caseStudies } from "@/lib/data/caseStudies";
import { practiceGroups } from "@/lib/data/practice";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: `${c.name} (practice study)`,
    description: c.oneLiner,
    openGraph: { title: `${c.name} · Pooja Tumma`, description: c.oneLiner },
  };
}

function Paras({ items }: { items: string[] }) {
  return (
    <div className="prose-memo">
      {items.map((t) => (
        <p key={t}>{t}</p>
      ))}
    </div>
  );
}

function Titled({ items }: { items: { title: string; detail: string }[] }) {
  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {items.map((s) => (
        <li key={s.title} className="py-4">
          <p className="font-medium text-ink">{s.title}</p>
          <p className="mt-1">{s.detail}</p>
        </li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) notFound();

  const order = practiceGroups.flatMap((g) => g.slugs);
  const next = caseStudies.find((x) => x.slug === order[(order.indexOf(slug) + 1) % order.length]) ?? caseStudies[0];
  const group = practiceGroups.find((g) => g.slugs.includes(slug));

  const parts: MemoPart[] = [];
  if (c.context) parts.push({ id: "context", title: "Context", body: <Paras items={c.context} /> });
  if (c.problem) parts.push({ id: "problem", title: "The problem", body: <Paras items={c.problem} /> });
  if (c.users) parts.push({ id: "users", title: "Who I studied", body: <Bullets items={c.users} /> });
  if (c.research) parts.push({ id: "research", title: "What I did", body: <Paras items={c.research} /> });
  if (c.insights) parts.push({ id: "insights", title: "What I found", body: <Titled items={c.insights} /> });
  if (c.productGoal)
    parts.push({
      id: "goal",
      title: "The goal",
      body: <blockquote className="border-l-2 border-mark pl-5 font-serif text-[1.3rem] leading-snug text-ink">{c.productGoal}</blockquote>,
    });
  if (c.solution) parts.push({ id: "solution", title: "What I proposed", body: <Titled items={c.solution} /> });
  if (c.prioritization) parts.push({ id: "prioritization", title: "Order and sequencing", body: <Bullets items={c.prioritization} /> });
  if (c.tradeoffs && c.tradeoffs.length) parts.push({ id: "tradeoffs", title: "Tradeoffs", body: <TradeoffTable rows={c.tradeoffs} /> });
  if (c.metrics)
    parts.push({
      id: "metrics",
      title: "The numbers",
      body: (
        <MetricRow
          items={c.metrics}
          note="Anything marked target is a proposal, not a measured result. See where the numbers come from at the top of this page."
        />
      ),
    });
  if (c.outcome) parts.push({ id: "outcome", title: "Where it landed", body: <Bullets items={c.outcome} /> });
  if (c.nextSteps) parts.push({ id: "next", title: "Next", body: <Bullets items={c.nextSteps} /> });

  return (
    <article>
      <header className="border-b border-rule pb-12 pt-28 sm:pb-16 sm:pt-36">
        <Container>
          <Link href="/practice" className="link-ink text-[0.88rem] text-muted">
            ← All practice studies
          </Link>
          <p className="label mt-10 text-muted">
            ○ {c.kind === "group" ? "Group practice study" : "Practice study"} <span className="text-rule-strong">·</span> {group?.skill ?? c.skillTag}
          </p>
          <h1 className="display mt-5 max-w-[16ch] text-balance text-[clamp(2.6rem,6.4vw,5.6rem)]">
            {c.name}
          </h1>
          <p className="mt-6 max-w-[48ch] text-pretty text-[1.2rem] leading-[1.45] text-ink-soft sm:text-[1.35rem]">{c.oneLiner}</p>
          <dl className="mt-10 grid max-w-4xl grid-cols-1 gap-6 border-t border-ink pt-5 text-[0.95rem] leading-relaxed md:grid-cols-3">
            <div>
              <dt className="label text-muted">What this is</dt>
              <dd className="mt-1.5 text-ink-soft">{c.program}. Practice on a product I don&apos;t work on, not shipped work.</dd>
            </div>
            {c.numbers ? (
              <div className={c.credit ? "" : "md:col-span-2"}>
                <dt className="label text-muted">Where the numbers come from</dt>
                <dd className="mt-1.5 text-ink-soft">{c.numbers}</dd>
              </div>
            ) : null}
            {c.credit ? (
              <div>
                <dt className="label text-muted">Who did what</dt>
                <dd className="mt-1.5 text-ink-soft">{c.credit}</dd>
              </div>
            ) : null}
          </dl>
        </Container>
      </header>

      <Container className="py-12 sm:py-16">
        <Memo parts={parts} />
      </Container>

      <Container className="pb-20">
        <Link href={`/case-studies/${next.slug}`} className="group block border-t border-ink pt-6">
          <p className="label text-muted">Next study</p>
          <p className="mt-2 text-[clamp(1.8rem,3vw,2.6rem)] font-semibold tracking-[-0.04em] transition-colors group-hover:text-mark">{next.name} →</p>
          <p className="mt-1 text-ink-soft">{next.oneLiner}</p>
        </Link>
      </Container>
      <SiteFooter />
    </article>
  );
}
