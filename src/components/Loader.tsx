"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/motion";

const fields = [
  { tag: "{{name}}", value: "Pooja Tumma" },
  { tag: "{{role}}", value: "Product Manager" },
  { tag: "{{built}}", value: "QuillStudio, from zero" },
];

/**
 * The intro is QuillStudio's own job, done to the portfolio: a template fills its tags,
 * gets approved, and becomes the page. First visit per session only.
 */
export default function Loader() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const done = () => {
      try {
        sessionStorage.setItem("pt-intro", "1");
      } catch {}
      html.removeAttribute("data-intro");
      html.setAttribute("data-seen", "");
      window.dispatchEvent(new CustomEvent("pt:intro", { detail: false }));
      window.dispatchEvent(new Event("pt:ready"));
    };

    if (html.hasAttribute("data-seen") || html.hasAttribute("data-reduced") || !root.current) {
      window.dispatchEvent(new Event("pt:ready"));
      return;
    }

    html.setAttribute("data-intro", "");
    window.dispatchEvent(new CustomEvent("pt:intro", { detail: true }));

    const el = root.current;
    const q = gsap.utils.selector(el);
    const counter = { v: 0 };
    const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: done });

    tl.from(q("[data-sheet]"), { y: 20, opacity: 0, duration: 0.3 })
      .to(counter, {
        v: 100,
        duration: 0.85,
        ease: "power1.inOut",
        onUpdate: () => {
          const n = q("[data-count]")[0];
          if (n) n.textContent = String(Math.round(counter.v)).padStart(3, "0");
        },
      }, 0.05)
      .to(q("[data-tag]"), { opacity: 0, y: -6, duration: 0.16, stagger: 0.1 }, 0.2)
      .fromTo(q("[data-value]"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.24, stagger: 0.1 }, 0.28)
      .fromTo(q("[data-stamp]"), { scale: 1.6, opacity: 0, rotate: -14 }, { scale: 1, opacity: 1, rotate: -8, duration: 0.3, ease: "back.out(2.2)" }, 0.68)
      .to(q("[data-sheet]"), { scale: 9, opacity: 0, duration: 0.45, ease: "power3.in" }, 0.95)
      .to(el, { opacity: 0, duration: 0.25, ease: "power1.out" }, 1.15);

    return () => {
      tl.kill();
      html.removeAttribute("data-intro");
    };
  }, []);

  return (
    <div
      ref={root}
      data-loader
      aria-hidden="true"
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-paper"
    >
      <div data-sheet className="relative w-[min(78vw,300px)] origin-center rounded-[6px] border border-rule bg-card px-6 pb-7 pt-6 shadow-[0_30px_80px_-40px_rgba(13,13,14,0.35)]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-mark">template / portfolio</span>
          <span className="h-1.5 w-1.5 rounded-full bg-mark" />
        </div>
        <div className="mt-7 space-y-4">
          {fields.map((f) => (
            <div key={f.tag} className="relative h-6 border-b border-dashed border-rule-strong/70">
              <span data-tag className="absolute left-0 top-0 font-mono text-[0.8rem] text-mark">
                {f.tag}
              </span>
              <span data-value className="absolute left-0 top-0 text-[0.98rem] font-medium text-ink opacity-0">
                {f.value}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-8 h-1.5 w-2/3 rounded-full bg-paper-deep" />
        <div className="mt-2 h-1.5 w-1/2 rounded-full bg-paper-deep" />
        <div
          data-stamp
          className="absolute -right-4 bottom-5 rotate-[-8deg] rounded-full opacity-0 border-2 border-ok px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ok"
        >
          Approved
        </div>
      </div>
      <span data-count className="tabular absolute bottom-6 left-6 text-[0.8rem] text-muted sm:bottom-8 sm:left-8">
        000
      </span>
      <span className="absolute bottom-6 right-6 text-[0.8rem] text-muted sm:bottom-8 sm:right-8">Generating</span>
    </div>
  );
}
