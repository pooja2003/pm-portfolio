import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { toolkit } from "@/lib/data/profile";

export default function Toolkit() {
  return (
    <section className="border-b border-line py-24 sm:py-28">
      <Container>
        <SectionHeading eyebrow="My PM Toolkit" title="What I actually use." />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {toolkit.map((group, i) => (
            <Reveal
              key={group.category}
              delay={i * 0.06}
              className="rounded-2xl border border-line bg-bg-raised p-6"
            >
              <h3 className="font-mono text-xs uppercase tracking-wide text-accent">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-line px-3 py-1 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
