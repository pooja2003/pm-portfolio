"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/motion";

/** Weighted scrolling, wired into GSAP so pinned sections stay in sync. Off for reduced motion. */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, anchors: { offset: -72 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onIntro = (e: Event) => {
      if ((e as CustomEvent<boolean>).detail) lenis.stop();
      else lenis.start();
    };
    window.addEventListener("pt:intro", onIntro);
    if (document.documentElement.hasAttribute("data-intro")) lenis.stop();

    return () => {
      window.removeEventListener("pt:intro", onIntro);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
