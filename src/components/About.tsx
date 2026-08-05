import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="border-b border-line py-24 sm:py-28">
      <Container>
        <SectionHeading eyebrow="About" title="I started on the engineering side." />
        <Reveal delay={0.1} className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-muted">
          <p>
            I started as a product engineer, shipping enterprise Salesforce and
            AWS systems for clients who cared about outcomes, not architecture
            diagrams. Working on those products exposed me to the actual PM
            job before I had the title for it — translating an ambiguous
            business ask into a spec someone could build, then defending the
            tradeoffs that spec implied.
          </p>
          <p>
            Building StratumAI on my own — problem framing, architecture,
            build, and public launch — is what pulled me toward AI
            specifically. Independently identifying a bottleneck, fixing it,
            and proving the fix with a benchmark before shipping is product
            management, whether or not the org chart says so.
          </p>
          <p className="text-fg">
            I realized I was already doing parts of the PM job. I want to own
            the problem and the product, not just the implementation — which
            is why I&apos;m formalizing it through Airtribe&apos;s AI-First PM
            Program while I keep shipping.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
