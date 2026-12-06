"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { works, type Work } from "@/lib/data/home";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { ApprovalVisual, BookingVisual, ParallelVisual } from "@/components/home/WorkVisuals";

const toneClass: Record<Work["tone"], string> = {
  night: "bg-night text-paper",
  paper: "bg-card text-ink border border-rule",
  quiet: "bg-paper-deep text-ink",
};
const mutedClass: Record<Work["tone"], string> = {
  night: "text-white/55",
  paper: "text-muted",
  quiet: "text-muted",
};
const lineClass: Record<Work["tone"], string> = {
  night: "border-white/12",
  paper: "border-rule",
  quiet: "border-rule-strong/60",
};

function Visual({ v }: { v: Work["visual"] }) {
  if (v === "approval") return <ApprovalVisual />;
  if (v === "parallel") return <ParallelVisual />;
  return <BookingVisual />;
}

/** Projects as a stack of cards in depth: each new one slides over, the one beneath sinks back. */
export default function WorkStack() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(el.querySelectorAll("[data-card]"));
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        gsap.to(card.querySelector("[data-card-inner]"), {
          scale: 0.9 - (cards.length - 2 - i) * 0.02,
          filter: "brightness(0.9)",
          y: -24,
          ease: "none",
          scrollTrigger: { trigger: next, start: "top 65%", end: "top 14%", scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="work" ref={root} aria-labelledby="work-title" className="px-4 pb-[12vh] pt-[16vh] sm:px-6">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <h2 id="work-title" className="display text-[clamp(2.8rem,7.2vw,7.4rem)] md:col-span-8">
            Three products,
            <br />
            <span className="accent text-[1.04em] font-normal">all</span> in real use.
          </h2>
          <p className="max-w-[24rem] text-[1.05rem] leading-[1.5] text-ink-soft md:col-span-4 md:justify-self-end">
            One product I run as PM, one AI system I built and benchmarked, and one tool a local business runs on every day.
          </p>
        </div>

        <div className="mt-16 space-y-6 md:space-y-[18vh]">
          {works.map((w, i) => (
            <article
              key={w.name}
              data-card
              className="md:motion-safe:sticky"
              style={{ top: `calc(12vh + ${i * 18}px)` }}
              aria-labelledby={`work-${i}`}
            >
              <div
                data-card-inner
                className={`grain relative origin-top overflow-hidden rounded-[28px] ${toneClass[w.tone]} will-change-transform`}
              >
                <div className="grid min-h-[min(76vh,680px)] grid-cols-1 gap-10 p-5 sm:p-10 lg:grid-cols-12 lg:p-14">
                  <div className="flex flex-col lg:col-span-6">
                    <div className="flex items-center gap-3">
                      <span className={`tabular text-[0.85rem] ${mutedClass[w.tone]}`}>0{i + 1}</span>
                      <span className={`h-px flex-1 border-t ${lineClass[w.tone]}`} />
                      <span className={`hidden text-[0.85rem] sm:inline ${mutedClass[w.tone]}`}>{w.kicker}</span>
                    </div>
                    <h3 id={`work-${i}`} className="display mt-8 text-[clamp(2.1rem,10.5vw,3.6rem)] sm:mt-10 lg:text-[clamp(3.6rem,6.4vw,6.2rem)]">
                      {w.name}
                    </h3>
                    <p className="mt-6 max-w-[30rem] text-pretty text-[1.1rem] leading-[1.5] opacity-90">{w.summary}</p>

                    <dl className={`mt-auto grid grid-cols-3 gap-4 border-t pt-6 ${lineClass[w.tone]}`}>
                      {w.metrics.map((m) => (
                        <div key={m.label} className="flex flex-col">
                          <dt className={`order-2 mt-1 text-[0.8rem] leading-snug ${mutedClass[w.tone]}`}>{m.label}</dt>
                          <dd className="tabular text-[clamp(1.8rem,2.8vw,2.6rem)] font-semibold leading-none tracking-[-0.04em]">
                            {m.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-8 flex flex-wrap gap-3">
                      {w.slug ? (
                        <Link
                          href={`/work/${w.slug}`}
                          className={`rounded-full px-5 py-3 text-[0.9rem] font-medium transition-opacity hover:opacity-85 ${
                            w.tone === "night" ? "bg-paper text-ink" : "bg-ink text-paper"
                          }`}
                        >
                          Read the case study
                        </Link>
                      ) : null}
                      {w.links?.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                          className={`rounded-full border px-5 py-3 text-[0.9rem] transition-colors ${lineClass[w.tone]} hover:bg-black/[0.04]`}
                        >
                          {l.label}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 lg:col-start-8">
                    <Visual v={w.visual} />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
