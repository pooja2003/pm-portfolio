import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import SiteFooter from "@/components/SiteFooter";
import { caseStudies } from "@/lib/data/caseStudies";
import { practiceGroups, practiceProgram } from "@/lib/data/practice";

export const metadata: Metadata = {
  title: "Practice studies",
  description: "Graded product studies from the Airtribe AI-First Product Management course, grouped by skill.",
};

export default function PracticePage() {
  return (
    <article>
      <header className="border-b border-rule pb-12 pt-28 sm:pb-16 sm:pt-36">
        <Container>
          <Link href="/#practice" className="link-ink text-[0.88rem] text-muted">
            ← Home
          </Link>
          <p className="label mt-10 text-muted">○ Practice</p>
          <h1 className="display mt-5 text-[clamp(2.8rem,7vw,6.2rem)]">
            Products I <span className="accent text-[1.04em] font-normal">don&apos;t</span> run.
          </h1>
          <p className="mt-6 max-w-[52ch] text-pretty text-[1.15rem] leading-[1.5] text-ink-soft sm:text-[1.25rem]">
            {caseStudies.length} graded studies from the {practiceProgram}. They are practice, not shipped work: some on real products, some on cases set by the course.
            Each study opens with where its numbers come from: my own research, public data, my estimates, or proposed targets.
          </p>
        </Container>
      </header>

      <Container className="py-12 sm:py-16">
        <div className="space-y-14">
          {practiceGroups.map((g) => (
            <section key={g.skill} aria-labelledby={`g-${g.skill}`} className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <h2 id={`g-${g.skill}`} className="label pt-1 text-muted md:col-span-3">
                {g.skill}
              </h2>
              <ul className="divide-y divide-rule border-y border-rule md:col-span-9">
                {g.slugs.map((slug) => {
                  const c = caseStudies.find((x) => x.slug === slug);
                  if (!c) return null;
                  return (
                    <li key={slug}>
                      <Link href={`/case-studies/${slug}`} className="group block py-6 transition-colors hover:bg-card sm:px-2">
                        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="text-[clamp(1.3rem,2vw,1.7rem)] font-semibold tracking-[-0.03em] transition-colors group-hover:text-mark">
                            {c.name}
                          </span>
                          {c.kind === "group" ? (
                            <span className="rounded-full bg-paper-deep px-2 py-0.5 text-[0.72rem] font-medium text-ink-soft">Group project</span>
                          ) : null}
                        </span>
                        <span className="mt-2 block max-w-[68ch] text-[0.98rem] leading-[1.5] text-ink-soft">{c.oneLiner}</span>
                        <span className="mt-2 block text-[0.85rem] text-muted">{c.skillTag}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </Container>
      <SiteFooter />
    </article>
  );
}
