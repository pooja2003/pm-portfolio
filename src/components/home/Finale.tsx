"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/data/profile";
import { gsap, prefersReducedMotion } from "@/lib/motion";

function MumbaiTime() {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular">{t ? `${t} IST` : "IST, UTC+5:30"}</span>;
}

function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2000);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      }}
      className="min-w-[9.5rem] rounded-full border border-white/25 px-6 py-3.5 text-[0.95rem] font-medium text-white transition-colors hover:border-white"
      aria-live="polite"
    >
      {copied ? "Copied" : "Copy email"}
    </button>
  );
}

/** The page ends on one action: write to me. The name sits behind it as texture, not a headline. */
export default function Finale() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-up]",
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 70%" } },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  const links = [
    { label: "LinkedIn", href: profile.linkedin, external: true },
    { label: "GitHub", href: profile.github, external: true },
    { label: "Resume", href: profile.resumeFile, external: true },
  ];

  return (
    <section
      id="contact"
      ref={root}
      aria-labelledby="contact-title"
      className="grain relative overflow-hidden bg-night px-4 pt-[18vh] text-paper sm:px-6"
    >
      <div className="mx-auto max-w-[1440px]">
        <p data-up className="label text-white/50">
          Get in touch
        </p>
        <h2 id="contact-title" data-up className="display mt-6 text-[clamp(3rem,8.4vw,8.6rem)]">
          Let&rsquo;s build
          <br />
          what&rsquo;s <span className="accent text-[1.04em] font-normal text-[#9aa2ff]">next.</span>
        </h2>

        <div data-up className="mt-14 border-t border-white/12 pt-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <a
              href={`mailto:${profile.email}`}
              className="break-all text-[clamp(1.5rem,3vw,2.8rem)] font-medium tracking-[-0.03em] text-white"
            >
              {profile.email}
            </a>
            <div className="flex flex-wrap gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="rounded-full bg-white px-6 py-3.5 text-[0.95rem] font-semibold text-ink transition-colors hover:bg-[#dfe2ff]"
              >
                Email me
              </a>
              <CopyEmail email={profile.email} />
            </div>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="text-[0.95rem] text-white/55 transition-colors hover:text-white"
                >
                  {l.label} <span aria-hidden>↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-2 text-[0.85rem] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <span>Mumbai · <MumbaiTime /></span>
          <span>Open to Product Manager roles</span>
        </div>
      </div>

      <p
        data-name
        aria-hidden
        className="display pointer-events-none -mx-4 mt-[10vh] flex select-none justify-center overflow-hidden whitespace-nowrap pb-[0.13em] text-[15.4vw] leading-[0.82] tracking-[-0.06em] text-white/[0.07] sm:-mx-6"
      >
        {profile.name}
      </p>
    </section>
  );
}
