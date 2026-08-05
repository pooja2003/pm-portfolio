import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { achievements, certifications, education, leadership } from "@/lib/data/profile";
import { Award } from "lucide-react";

export default function Achievements() {
  return (
    <section className="border-b border-line py-24 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Achievements" title="Kept compact, on purpose." />

        <div className="mt-14 grid gap-10 lg:grid-cols-3">
          <Reveal>
            <h3 className="font-mono text-xs uppercase tracking-wide text-muted-2">
              Recognition & certifications
            </h3>
            <ul className="mt-4 space-y-4">
              {achievements.map((a) => (
                <li key={a.title} className="flex gap-3">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <p className="text-sm font-medium text-fg">{a.title}</p>
                    <p className="mt-0.5 text-sm text-muted">{a.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <h3 className="font-mono text-xs uppercase tracking-wide text-muted-2">
              Education
            </h3>
            <div className="mt-4">
              <p className="text-sm font-medium text-fg">{education.degree}</p>
              <p className="mt-1 text-sm text-muted">{education.school}</p>
              <p className="mt-1 font-mono text-xs text-muted-2">
                {education.date} · {education.location} · {education.gpa}
              </p>
            </div>
            <h3 className="mt-8 font-mono text-xs uppercase tracking-wide text-muted-2">
              Other certifications
            </h3>
            <ul className="mt-3 space-y-1.5">
              {certifications.map((c) => (
                <li key={c} className="text-sm text-muted">
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.16}>
            <h3 className="font-mono text-xs uppercase tracking-wide text-muted-2">
              Leadership
            </h3>
            <ul className="mt-4 space-y-4">
              {leadership.map((l) => (
                <li key={l.title}>
                  <p className="text-sm font-medium text-fg">{l.title}</p>
                  <p className="mt-0.5 text-sm text-muted">{l.detail}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
