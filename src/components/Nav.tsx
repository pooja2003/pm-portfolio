"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/data/profile";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#case-studies", label: "Case Studies" },
  { href: "/#experience", label: "Experience" },
  { href: "/#ai", label: "AI" },
  { href: "/#about", label: "About" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-300 ${
        scrolled
          ? "border-line bg-bg/85 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 md:px-8">
        <Link
          href="/"
          className="font-mono text-sm font-medium tracking-tight text-fg"
        >
          Pooja Tumma
          <span className="ml-2 hidden text-muted-2 sm:inline">
            / product
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {isHome &&
            links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-muted transition-colors hover:text-fg"
              >
                {l.label}
              </a>
            ))}
          {!isHome && (
            <Link
              href="/"
              className="text-sm text-muted transition-colors hover:text-fg"
            >
              ← Back home
            </Link>
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={profile.resumeFile}
            download
            className="text-sm text-muted transition-colors hover:text-fg"
          >
            Resume
          </a>
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-1 rounded-full border border-line-strong bg-bg-raised px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
          >
            Let&apos;s talk
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          className="text-fg md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-bg px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {isHome &&
              links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-sm text-muted hover:text-fg"
                >
                  {l.label}
                </a>
              ))}
            {!isHome && (
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="text-sm text-muted hover:text-fg"
              >
                ← Back home
              </Link>
            )}
            <a
              href={profile.resumeFile}
              download
              className="text-sm text-muted hover:text-fg"
            >
              Resume
            </a>
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-accent"
            >
              Let&apos;s talk →
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
