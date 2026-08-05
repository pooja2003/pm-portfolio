import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { experience } from "@/lib/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="border-b border-line py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Product Engineering Experience"
          title="Where I learned to ship products in the real world."
          description={experience.framing}
        />

        <Reveal delay={0.1} className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h3 className="text-xl font-semibold text-fg">
              {experience.company}
            </h3>
            <p className="text-sm text-muted-2">
              {experience.companyDescription}
            </p>
            <p className="mt-3 text-sm text-muted">{experience.title}</p>
            <p className="mt-1 font-mono text-xs text-muted-2">
              {experience.dates} · {experience.location}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6">
              {experience.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-mono text-2xl font-semibold text-fg">
                    {m.value}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-muted-2">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ul className="space-y-4">
            {experience.bullets.map((b) => (
              <li
                key={b}
                className="rounded-xl border border-line bg-bg-raised p-4 text-sm leading-relaxed text-muted"
              >
                {b}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.2} className="mt-14 rounded-2xl border border-line bg-bg-raised p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            The recurring pattern
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-4">
            {[
              { label: "Ambiguous ask", body: experience.story.ambiguous },
              { label: "Product decision", body: experience.story.decision },
              { label: "Engineering execution", body: experience.story.execution },
              { label: "Production outcome", body: experience.story.outcome },
            ].map((s, i, arr) => (
              <div key={s.label} className="relative">
                <p className="font-mono text-[11px] uppercase tracking-wide text-muted-2">
                  0{i + 1} · {s.label}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {s.body}
                </p>
                {i < arr.length - 1 && (
                  <span className="pointer-events-none absolute -right-2 top-0 hidden text-line-strong sm:block">
                    /
                  </span>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
