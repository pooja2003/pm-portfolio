import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import Container from "./Container";
import Reveal from "./Reveal";
import { profile } from "@/lib/data/profile";

export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            Contact
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            Have a product problem worth solving?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            I&apos;m looking for Associate Product Manager, Product Manager,
            AI Product Manager, and Technical Product Manager roles at
            startups and high-growth technology companies.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-bg transition-transform hover:scale-[1.02]"
            >
              <Mail className="h-4 w-4" />
              {profile.email}
            </a>
            <a
              href={profile.resumeFile}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6 border-t border-line pt-8">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
            >
              <Github className="h-4 w-4" />
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
