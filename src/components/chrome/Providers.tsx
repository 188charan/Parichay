"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis, getLenis } from "@/lib/lenisInstance";

/**
 * App-wide providers:
 *  - Motion: honour the user's reduced-motion setting everywhere.
 *  - Lenis: weighted smooth scrolling, driven by the GSAP ticker so
 *    ScrollTrigger and Lenis share one rAF loop.
 * Mounted once in the root layout so it survives route changes.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // New page → start at the top (or at the hash target) and re-measure pins.
  useEffect(() => {
    const lenis = getLenis();
    const hash = window.location.hash.slice(1);
    const target = hash ? document.getElementById(hash) : null;

    if (target && lenis) {
      lenis.scrollTo(target, { immediate: true, force: true });
    } else if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    } else if (!target) {
      window.scrollTo(0, 0);
    }
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    return () => window.clearTimeout(t);
  }, [pathname]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
