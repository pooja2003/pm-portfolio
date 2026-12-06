"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/lib/data/profile";

const links = [
  { id: "story", href: "/#story", label: "Story" },
  { id: "work", href: "/#work", label: "Work" },
  { id: "decisions", href: "/#decisions", label: "Decisions" },
  { id: "practice", href: "/#practice", label: "Practice" },
];
const sectionIds = ["story", "work", "decisions", "practice", "contact"];

/** Which section is under the middle of the screen. Null at the hero. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const seen = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
        setActive(sectionIds.find((id) => seen.get(id)) ?? null);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [enabled]);
  return enabled ? active : null;
}

const pill =
  "rounded-full border border-black/[0.06] bg-card/80 shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_8px_24px_-16px_rgba(0,0,0,0.25)] backdrop-blur-md";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === "/";
  const spied = useActiveSection(onHome);
  const active = onHome
    ? spied
    : pathname.startsWith("/work")
      ? "work"
      : pathname.startsWith("/case-studies") || pathname.startsWith("/practice")
        ? "practice"
        : null;

  return (
    <header data-site-header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-[1440px] items-start justify-between px-4 pt-4 sm:px-6 sm:pt-5">
        <Link
          href="/"
          aria-label={`${profile.name}, home`}
          className={`${pill} pointer-events-auto flex h-11 items-center gap-2 px-4 text-[0.95rem] font-semibold tracking-[-0.02em] text-ink`}
        >
          <span className="h-2 w-2 rounded-full bg-mark" aria-hidden />
          Pooja Tumma
        </Link>

        <nav aria-label="Sections" className={`${pill} pointer-events-auto hidden h-11 items-center gap-1 p-1 md:flex`}>
          {links.map((l) => {
            const isActive = active === l.id;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive ? "location" : undefined}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-[0.88rem] transition-colors duration-300 ${
                  isActive ? "bg-ink/[0.07] text-ink" : "text-ink-soft hover:bg-ink/[0.05] hover:text-ink"
                }`}
              >
                <span
                  aria-hidden
                  className={`h-1.5 rounded-full bg-mark transition-all duration-300 ${isActive ? "w-1.5 opacity-100" : "w-0 opacity-0"}`}
                />
                {l.label}
              </Link>
            );
          })}
          <a
            href={profile.resumeFile}
            target="_blank"
            rel="noreferrer"
            className="rounded-full px-4 py-2 text-[0.88rem] text-ink-soft transition-colors hover:bg-ink/[0.05] hover:text-ink"
          >
            Resume
          </a>
          <Link
            href="/#contact"
            aria-current={active === "contact" ? "location" : undefined}
            className={`rounded-full px-4 py-2 text-[0.88rem] font-medium text-paper transition-colors hover:bg-mark ${
              active === "contact" ? "bg-mark" : "bg-ink"
            }`}
          >
            Get in touch
          </Link>
        </nav>

        <button
          type="button"
          className={`${pill} pointer-events-auto flex h-11 items-center px-5 text-[0.9rem] font-medium text-ink md:hidden`}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Sections"
          className={`${pill} pointer-events-auto mx-4 mt-2 rounded-[22px] p-2 md:hidden`}
        >
          <ul>
            {[...links, { id: "contact", href: "/#contact", label: "Get in touch" }].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === l.id ? "location" : undefined}
                  className={`block rounded-2xl px-4 py-3 text-[1.25rem] font-medium tracking-[-0.03em] text-ink hover:bg-ink/[0.05] ${
                    active === l.id ? "bg-ink/[0.07]" : ""
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={profile.resumeFile}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-[1.25rem] font-medium tracking-[-0.03em] text-ink hover:bg-ink/[0.05]"
              >
                Resume
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
