import Link from "next/link";
import { caseStudies } from "@/lib/data/caseStudies";
import { featuredPractice, practiceProgram } from "@/lib/data/practice";

/** Coursework, kept apart from shipped work and smaller in voice. Three studies, one per core PM skill. */
export default function Practice() {
  const items = featuredPractice
    .map((f) => ({ ...f, study: caseStudies.find((c) => c.slug === f.slug) }))
    .filter((f) => f.study);

  return (
    <section id="practice" aria-labelledby="practice-title" className="scroll-mt-20 border-t border-rule px-4 py-[14vh] sm:px-6">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="label text-muted">Practice</p>
            <h2 id="practice-title" className="display mt-4 text-[clamp(2.2rem,4.8vw,4.6rem)]">
              Products I <span className="accent text-[1.04em] font-normal">don&apos;t</span> run.
            </h2>
          </div>
          <p className="max-w-[26rem] text-[1.02rem] leading-[1.5] text-ink-soft md:col-span-5 md:justify-self-end">
            Graded studies from the {practiceProgram}. Each one says where its numbers come from.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {items.map(({ slug, skill, why, study }) => (
            <li key={slug}>
              <Link
                href={`/case-studies/${slug}`}
                className="group flex h-full flex-col rounded-2xl border border-rule bg-card p-6 transition-colors hover:border-ink sm:p-7"
              >
                <p className="label text-mark">{skill}</p>
                <p className="mt-4 text-[1.45rem] font-semibold leading-[1.15] tracking-[-0.03em]">{study!.name}</p>
                <p className="mt-3 flex-1 text-[0.98rem] leading-[1.5] text-ink-soft">{why}</p>
                <span className="mt-6 text-[0.9rem] text-ink transition-colors group-hover:text-mark">Read the study →</span>
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/practice" className="link-ink mt-8 inline-block text-[0.95rem]">
          All {caseStudies.length} practice studies →
        </Link>
      </div>
    </section>
  );
}
