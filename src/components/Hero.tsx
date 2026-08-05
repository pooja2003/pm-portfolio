"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import Container from "./Container";
import { profile } from "@/lib/data/profile";

const proof = [
  { value: "58%", label: "latency cut on StratumAI, benchmarked before launch" },
  { value: "100k+", label: "concurrent users on production systems she owns" },
  { value: "6 / 6", label: "enterprise deployments, zero critical incidents" },
  { value: "2+ yrs", label: "shipping enterprise AI, now training formally in PM" },
];

export default function Hero() {
  return (
    <section className="noise-grid relative overflow-hidden border-b border-line">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-40"
        style={{
          background:
            "radial-gradient(600px circle at 50% -10%, rgba(139,124,255,0.25), transparent 70%)",
        }}
      />
      <Container className="relative py-24 sm:py-32">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs uppercase tracking-[0.2em] text-accent"
        >
          Product Engineer → Product Manager
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-fg sm:text-5xl md:text-6xl"
        >
          I build products at the intersection of users, technology, and AI.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-muted"
        >
          Two years shipping enterprise AI and integration systems used by
          100k+ concurrent users. I identified a latency bottleneck in a
          multi-agent AI product, shipped a fix solo, and proved it with a
          benchmark before I launched it. I don&apos;t just write the spec —
          I can build the thing the spec describes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-bg transition-transform hover:scale-[1.02]"
          >
            View my work
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href={profile.resumeFile}
            download
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <Download className="h-4 w-4" />
            Download resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-muted transition-colors hover:text-fg"
          >
            Let&apos;s talk →
          </a>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-20 grid grid-cols-2 gap-8 border-t border-line pt-10 sm:grid-cols-4"
        >
          {proof.map((p) => (
            <div key={p.label}>
              <dt className="font-mono text-2xl font-semibold text-fg sm:text-3xl">
                {p.value}
              </dt>
              <dd className="mt-1 text-sm leading-snug text-muted-2">
                {p.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}
