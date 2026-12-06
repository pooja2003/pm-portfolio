import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ApprovalDiagram from "@/components/ApprovalDiagram";
import Container from "@/components/Container";
import SiteFooter from "@/components/SiteFooter";
import DecisionRecordCard from "@/components/DecisionRecordCard";
import Memo, { Bullets, MemoPart, MetricRow, TradeoffTable } from "@/components/Memo";
import ParallelDiagram from "@/components/ParallelDiagram";
import { decisions } from "@/lib/data/decisions";
import { productWork } from "@/lib/data/productWork";

export function generateStaticParams() {
  return productWork.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = productWork.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.tagline,
    openGraph: { title: `${p.name} · Pooja Tumma`, description: p.tagline },
  };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = productWork.find((x) => x.slug === slug);
  if (!p) notFound();

  const idx = productWork.findIndex((x) => x.slug === slug);
  const nextProject = productWork[(idx + 1) % productWork.length];
  const records = p.decisions
    .map((id) => decisions.find((d) => d.id === id))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const parts: MemoPart[] = [
    {
      id: "problem",
      title: "The problem",
      body: (
        <div className="prose-memo">
          {p.problem.map((t) => (
            <p key={t}>{t}</p>
          ))}
          {p.users ? (
            <div className="mt-6">
              <p className="label mb-3 text-muted">Who it affects</p>
              <Bullets items={p.users} />
            </div>
          ) : null}
        </div>
      ),
    },
    {
      id: "insight",
      title: "What was actually going on",
      body: (
        <>
          <blockquote className="border-l-2 border-mark pl-5 font-serif text-[1.35rem] leading-snug text-ink">{p.insight}</blockquote>
          {p.discovery ? (
            <div className="mt-8">
              <p className="label mb-3 text-muted">How I found it</p>
              <Bullets items={p.discovery} />
            </div>
          ) : null}
        </>
      ),
    },
  ];

  if (p.phases) {
    parts.push({
      id: "role",
      title: "Building it, then running it",
      body: (
        <ol className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {p.phases.map((ph) => (
            <li key={ph.period} className="border-t-2 border-ink pt-4">
              <p className="label tabular text-mark">{ph.period}</p>
              <p className="mt-1 font-serif text-[1.3rem]">{ph.role}</p>
              <div className="mt-3 text-[0.95rem]">
                <Bullets items={ph.points} />
              </div>
            </li>
          ))}
        </ol>
      ),
    });
  }

  parts.push(
    {
      id: "solution",
      title: "The shape of the solution",
      body: (
        <>
          {p.diagram === "parallel" ? <ParallelDiagram /> : null}
          {p.diagram === "approval" ? <ApprovalDiagram /> : null}
          <div className="mt-8">
            <Bullets items={p.solution} />
          </div>
        </>
      ),
    },
    {
      id: "decisions",
      title: "Key decisions",
      body: (
        <>
          <p className="mb-6">Switch each record between the product reason and the engineering reality.</p>
          <div className="grid grid-cols-1 gap-6">
            {records.map((r) => (
              <DecisionRecordCard key={r.id} records={[r]} showLink={false} />
            ))}
          </div>
        </>
      ),
    },
    ...(p.tradeoffs.length
      ? [{ id: "tradeoffs", title: "Other tradeoffs I accepted", body: <TradeoffTable rows={p.tradeoffs} /> }]
      : []),
    {
      id: "validation",
      title: "How it was validated",
      body: (
        <>
          <p>{p.validation}</p>
          <div className="mt-8">
            <MetricRow items={p.outcome} note={p.outcomeNote ?? "Measured figures, not targets."} />
          </div>
        </>
      ),
    }
  );

  if (p.openQuestions) {
    parts.push({
      id: "next",
      title: "The numbers that decide what's next",
      body: (
        <>
          <p className="mb-5">
            Client count shows QuillStudio is real, not that it is working. Each of these numbers settles a specific roadmap
            call.
          </p>
          <Bullets items={p.openQuestions} />
        </>
      ),
    });
  } else if (p.next) {
    parts.push({ id: "next", title: "The next iteration", body: <Bullets items={p.next} /> });
  }

  return (
    <article>
      <header className="border-b border-rule pb-12 pt-28 sm:pb-16 sm:pt-36">
        <Container>
          <Link href="/#work" className="link-ink text-[0.88rem] text-muted">
            ← All work
          </Link>
          <p className="label mt-10 text-muted">
            Case study <span className="text-rule-strong">·</span> <span className="text-ok">● {p.status}</span>
          </p>
          <h1 className="display mt-5 text-[clamp(3rem,8vw,7rem)]">{p.name}</h1>
          <p className="mt-6 max-w-[44ch] text-pretty text-[1.25rem] leading-[1.4] text-ink-soft sm:text-[1.45rem]">{p.tagline}</p>

          <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-6 border-t border-ink pt-5 text-[0.92rem] sm:grid-cols-4">
            <div>
              <dt className="label text-muted">Role</dt>
              <dd className="mt-1.5">{p.role}</dd>
            </div>
            <div>
              <dt className="label text-muted">When</dt>
              <dd className="mt-1.5">{p.timeframe}</dd>
            </div>
            <div>
              <dt className="label text-muted">Status</dt>
              <dd className="mt-1.5">{p.status}</dd>
            </div>
            {p.links ? (
              <div>
                <dt className="label text-muted">Links</dt>
                <dd className="mt-1.5 flex flex-col gap-1">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="link-ink">
                      {l.label} ↗
                    </a>
                  ))}
                </dd>
              </div>
            ) : null}
          </dl>

          {p.note ? (
            <p className="mt-8 max-w-[70ch] border-l-2 border-rule-strong pl-4 text-[0.86rem] leading-relaxed text-muted">{p.note}</p>
          ) : null}
        </Container>
      </header>

      <Container className="py-12 sm:py-16">
        <Memo parts={parts} />
      </Container>

      <Container className="pb-20">
        <Link href={`/work/${nextProject.slug}`} className="group block border-t border-ink pt-6">
          <p className="label text-muted">Next case study</p>
          <p className="mt-2 text-[clamp(1.8rem,3vw,2.6rem)] font-semibold tracking-[-0.04em] transition-colors group-hover:text-mark">{nextProject.name} →</p>
          <p className="mt-1 text-ink-soft">{nextProject.tagline}</p>
        </Link>
      </Container>
      <SiteFooter />
    </article>
  );
}
