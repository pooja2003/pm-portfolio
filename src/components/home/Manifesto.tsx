import { manifesto } from "@/lib/data/home";

/** One idea, stated plainly. No effect: the words carry it. */
export default function Manifesto() {
  return (
    <section aria-label="How I work" className="px-4 pb-[5vh] pt-[12vh] sm:px-6 md:py-[16vh]">
      <p className="mx-auto max-w-[1180px] text-[clamp(1.9rem,4.4vw,4.2rem)] font-medium leading-[1.08] tracking-[-0.035em] text-ink">
        {manifesto.map((chunk, i) => (
          <span key={i} className={chunk.accent ? "accent text-[1.08em] text-mark" : undefined}>
            {chunk.t}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
