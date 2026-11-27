"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { philosophy, narrativeClose } from "@/data/philosophy";
import { Fade } from "@/components/ui2/Fade";
import { Split } from "@/components/ui2/Split";

/** A single word that "inks in" as scroll progress passes its slot. */
function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const start = (i / n) * 0.72;
  const o = useTransform(p, [start, start + 0.16], [0.14, 1]);
  const y = useTransform(p, [start, start + 0.16], [10, 0]);
  return (
    <motion.span style={{ opacity: o, y }} className="inline-block">
      {w}
      {" "}
    </motion.span>
  );
}

function Principle({ text, i }: { text: string; i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 82%", "end 48%"] });
  const words = text.split(" ");
  return (
    <li ref={ref} className="grid grid-cols-[3rem_1fr] items-baseline gap-4 py-5 sm:grid-cols-[5rem_1fr] sm:py-7">
      <span className="mono text-accent">{String(i + 1).padStart(2, "0")}</span>
      <p className="display text-[clamp(2.1rem,6.6vw,6.8rem)]">
        {words.map((w, k) => (
          <Word key={k} w={w} i={k} n={words.length} p={scrollYProgress} />
        ))}
      </p>
    </li>
  );
}

/** The "I build. I optimize…" crescendo — sticky stage driven by scroll. */
function Crescendo() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const lines = narrativeClose.slice(0, 4);
  const last = narrativeClose[4];

  const lineAnim = lines.map((_, i) => {
    const s = i * 0.14;
    // eslint-disable-next-line react-hooks/rules-of-hooks
    return { y: useTransform(p, [s, s + 0.1], [90, 0]), o: useTransform(p, [s, s + 0.1, 0.66, 0.78], [0, 1, 1, 0.05]) };
  });
  const finalO = useTransform(p, [0.66, 0.78], [0, 1]);
  const finalS = useTransform(p, [0.66, 0.92], [0.82, 1]);
  const finalC = useTransform(p, [0.66, 0.86], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);

  return (
    <div ref={ref} className="relative h-[330vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="wrap relative w-full">
          <div className="grid gap-1">
            {lines.map((l, i) => (
              <div key={l} className="overflow-hidden">
                <motion.p style={{ y: lineAnim[i].y, opacity: lineAnim[i].o }} className="display text-[clamp(3.2rem,12vw,12rem)]">
                  {l}
                </motion.p>
              </div>
            ))}
          </div>
          <motion.p
            aria-label={last}
            style={{ opacity: finalO, scale: finalS, clipPath: finalC, transformOrigin: "0 50%" }}
            className="display pointer-events-none absolute left-[clamp(1.25rem,4.5vw,4rem)] top-1/2 -translate-y-1/2 text-[clamp(3.6rem,13.5vw,14rem)] text-accent"
          >
            {last}
          </motion.p>
        </div>
      </div>
    </div>
  );
}

export function Principles() {
  return (
    <section id="principles" data-theme="ink" className="sheet">
      <div className="wrap">
        <Fade><span className="eyebrow"><b>10</b> Principles</span></Fade>
        <h2 className="display mt-6 text-[clamp(3rem,8vw,8rem)]">
          <Split text={"How I *think.*"} stagger={0.08} scribble />
        </h2>
        <ol className="mt-12 border-t border-hair">
          {philosophy.map((t, i) => (
            <Principle key={t} text={t} i={i} />
          ))}
        </ol>
      </div>
      <div className="mt-16">
        <Crescendo />
      </div>
    </section>
  );
}
