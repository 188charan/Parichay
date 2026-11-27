"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { hasSeenIntro, markIntroReady, markIntroSeen } from "@/lib/intro";
import { lockScroll } from "@/lib/lenisInstance";

/**
 * First-visit intro: परिचय resolves while a counter climbs 000 → 100, then the
 * curtain lifts to reveal base camp. Shown once per session.
 */
export function Loader() {
  const [phase, setPhase] = useState<"idle" | "run" | "done">("idle");
  const [n, setN] = useState(0);

  useEffect(() => {
    const skip = hasSeenIntro() || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (skip) {
      markIntroReady();
      const t = window.setTimeout(() => setPhase("done"), 0);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setPhase("run"), 0);
    lockScroll(true);

    let raf = 0;
    const t0 = performance.now();
    const dur = 1500;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        markIntroSeen();
        setPhase("done");
        lockScroll(false);
        window.setTimeout(markIntroReady, 450);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      window.clearTimeout(t);
      cancelAnimationFrame(raf);
      lockScroll(false);
    };
  }, []);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          data-chrome
          data-theme="forest"
          className="fixed inset-0 z-[400] flex flex-col justify-between p-[clamp(1.25rem,4vw,3rem)]"
          style={{ visibility: phase === "idle" ? "visible" : "visible" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
        >
          <div className="mono flex items-center justify-between text-mute">
            <span>Parichay · v2</span>
            <span>Bengaluru, IN</span>
          </div>

          <div className="relative">
            <motion.p
              initial={{ y: "40%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="deva select-none text-[clamp(5rem,22vw,20rem)] leading-[0.95] text-accent"
            >
              परिचय
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="ital -mt-2 text-[clamp(1.4rem,3vw,2.4rem)] text-mute"
            >
              an introduction, in motion.
            </motion.p>
          </div>

          <div className="flex items-end justify-between">
            <div className="mono text-mute">Climbing to base camp…</div>
            <div className="display tabular-nums text-[clamp(3rem,9vw,7rem)]" aria-hidden>
              {String(n).padStart(3, "0")}
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 h-1 bg-[var(--hair)]">
            <div className="h-full bg-accent" style={{ width: `${n}%` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
