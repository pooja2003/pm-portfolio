import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { principles } from "@/lib/data/profile";

export default function Principles() {
  return (
    <section className="border-b border-line py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="How I Think About Products"
          title="Principles, not slogans."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className="bg-bg-raised p-7">
              <span className="font-mono text-xs text-muted-2">
                0{i + 1}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-fg">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {p.body}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
