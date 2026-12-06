"use client";

import { useEffect, useState } from "react";

const steps = [
  { title: "Template uploaded", meta: "14 tags validated", who: null },
  { title: "Legal review", meta: "Approver 1 of 2", who: "RM" },
  { title: "Finance review", meta: "Approver 2 of 2", who: "AK" },
  { title: "Document generated", meta: "MSA_Acme.pdf · 3 pages", who: null },
];

/** A small working model of QuillStudio's approval flow. It runs on its own, on a loop. */
export default function LiveApproval({ className = "" }: { className?: string }) {
  const [done, setDone] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = window.setTimeout(() => setDone(steps.length), 0);
      return () => window.clearTimeout(t);
    }
    let n = 0;
    const id = window.setInterval(() => {
      n = n >= steps.length + 2 ? 0 : n + 1;
      setDone(Math.min(n, steps.length));
    }, 1100);
    return () => window.clearInterval(id);
  }, []);

  const complete = done >= steps.length;
  const status = complete ? "Live" : done === 0 ? "Draft" : "In review";

  return (
    <div
      className={`w-full max-w-[400px] rounded-[22px] border border-black/[0.06] bg-card p-2 shadow-[0_40px_80px_-40px_rgba(13,13,14,0.45),0_1px_0_rgba(255,255,255,0.8)_inset] ${className}`}
      aria-label="Example of a QuillStudio approval flow"
      role="img"
    >
      <div className="rounded-[16px] border border-rule/70 bg-paper/60 px-4 pb-4 pt-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[0.95rem] font-semibold tracking-[-0.02em]">Master Services Agreement</p>
            <p className="text-[0.75rem] text-muted">Template v3 · Acme Corp</p>
          </div>
          <span
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.72rem] font-medium transition-colors duration-500 ${
              complete ? "bg-ok/10 text-[#155a37]" : done === 0 ? "bg-ink/[0.06] text-ink-soft" : "bg-mark-soft text-mark"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${complete ? "bg-ok" : done === 0 ? "bg-muted" : "bg-mark animate-pulse"}`} />
            {status}
          </span>
        </div>

        <ol className="mt-4 space-y-1.5">
          {steps.map((s, i) => {
            const isDone = i < done;
            const isActive = i === done;
            return (
              <li
                key={s.title}
                className={`flex items-center gap-3 rounded-xl px-2.5 py-2 transition-all duration-500 ${
                  isActive ? "bg-card shadow-[0_6px_18px_-12px_rgba(0,0,0,0.35)]" : ""
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[0.7rem] transition-all duration-500 ${
                    isDone ? "border-ok bg-ok text-white" : isActive ? "border-mark text-mark" : "border-rule-strong text-muted"
                  }`}
                  aria-hidden
                >
                  {isDone ? (
                    <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M2.5 6.2 5 8.5l4.5-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block text-[0.86rem] font-medium transition-colors duration-500 ${isDone || isActive ? "text-ink" : "text-muted"}`}>
                    {s.title}
                  </span>
                  <span className="block truncate text-[0.74rem] text-muted">{s.meta}</span>
                </span>
                {s.who ? (
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-paper-deep text-[0.62rem] font-semibold text-ink-soft">
                    {s.who}
                  </span>
                ) : null}
              </li>
            );
          })}
        </ol>

        <div className="mt-3 h-1 overflow-hidden rounded-full bg-paper-deep">
          <div
            className="h-full rounded-full bg-ink transition-[width] duration-700 ease-out"
            style={{ width: `${(done / steps.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
