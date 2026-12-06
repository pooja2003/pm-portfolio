"use client";

import { useEffect, useRef } from "react";
import { chapters } from "@/lib/data/home";
import { gsap, prefersReducedMotion } from "@/lib/motion";

/**
 * Two promotions in two years, shown as one timeline so the progression reads at a glance.
 * No pinning: the section scrolls like the rest of the page.
 */
export default function Story() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 70%", once: true } });
      tl.fromTo("[data-rail]", { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "power2.inOut" })
        .fromTo(
          "[data-step]",
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.15 },
          0.15,
        );
    }, el);
    return () => ctx.revert();
  }, []);

  const last = chapters.length - 1;

  return (
    <section id="story" ref={root} aria-labelledby="story-title" className="px-4 py-[14vh] sm:px-6">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <h2 id="story-title" className="display text-[clamp(2.6rem,6vw,6rem)] md:col-span-8">
            Two promotions
            <br />
            in <span className="accent text-[1.04em] font-normal">two</span> years.
          </h2>
          <p className="max-w-[24rem] text-[1.05rem] leading-[1.5] text-ink-soft md:col-span-4 md:justify-self-end">
            Same company, same product, three different jobs. Each one changed what I was responsible for.
          </p>
        </div>

        <div className="relative mt-16 md:mt-20">
          {/* Rail: horizontal on desktop, vertical on phones */}
          <div
            data-rail
            aria-hidden
            className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-rule-strong md:inset-x-0 md:bottom-auto md:left-0 md:top-[7px] md:h-px md:w-auto md:origin-left"
          />
          <ol className="relative grid grid-cols-1 gap-14 md:grid-cols-3 md:gap-8 lg:gap-12">
            {chapters.map((c, i) => {
              const now = i === last;
              return (
                <li key={c.year} data-step className="relative pl-9 md:pl-0 md:pt-12">
                  <span
                    aria-hidden
                    className={`absolute left-0 top-0.5 h-[15px] w-[15px] rounded-full border-2 md:top-0 ${
                      now ? "border-mark bg-mark" : "border-ink bg-paper"
                    }`}
                  />
                  <p className="label tabular flex flex-wrap items-center gap-x-2 text-muted">
                    <span>
                      {c.month}·{c.year}
                    </span>
                    <span className="text-rule-strong">/</span>
                    <span className={now ? "text-mark" : undefined}>{c.role}</span>
                    {now ? (
                      <span className="rounded-full bg-mark-soft px-2 py-0.5 text-[0.62rem] text-mark">Now</span>
                    ) : null}
                  </p>
                  <p className="display tabular mt-5 text-[clamp(4.2rem,7vw,7rem)] leading-[0.85]">{c.stat.value}</p>
                  <p className="mt-3 max-w-[20rem] text-[1rem] leading-[1.4] text-ink-soft md:min-h-[2.8em]">{c.stat.label}</p>
                  <h3 className="mt-8 border-t border-rule pt-6 text-[1.35rem] font-semibold leading-[1.15] tracking-[-0.03em]">
                    {c.headline}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {c.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[0.98rem] leading-[1.5] text-ink-soft">
                        <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-ink/50" aria-hidden />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
