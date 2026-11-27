"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Database, Activity, SlidersHorizontal, Gauge, BarChart3, type LucideIcon } from "lucide-react";
import { optimizations, type Optimization } from "@/data/whatIDo";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { Scramble } from "@/components/ui2/Scramble";

const ICONS: Record<Optimization["icon"], LucideIcon> = {
  storage: Database,
  observability: Activity,
  config: SlidersHorizontal,
  performance: Gauge,
  analytics: BarChart3,
};

function Row({ o, i }: { o: Optimization; i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -18% 0px" });
  const Icon = ICONS[o.icon];

  return (
    <li ref={ref} className="group relative border-b border-hair py-7 md:py-9">
      <div className="grid items-center gap-x-8 gap-y-3 md:grid-cols-[2.5rem_1.15fr_3.5rem_1.3fr_13rem]">
        <span className="mono text-accent">{String(i + 1).padStart(2, "0")}</span>

        {/* FROM — struck through as it's resolved */}
        <p className="display-md relative w-fit text-[clamp(1.5rem,3.1vw,2.9rem)] text-faint">
          {o.from}
          <motion.span
            aria-hidden
            className="absolute left-0 top-[54%] h-[3px] w-full origin-left bg-accent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: inView ? 1 : 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
          />
        </p>

        <motion.span
          aria-hidden
          className="hidden h-12 w-12 place-items-center rounded-full bg-fg text-[var(--bg)] md:grid"
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: inView ? 1 : 0, rotate: inView ? 0 : -90 }}
          transition={{ delay: 0.7, type: "spring", stiffness: 260, damping: 18 }}
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
          </svg>
        </motion.span>

        {/* TO — decodes out of noise */}
        <p className="display-md text-[clamp(1.5rem,3.1vw,2.9rem)] transition-transform duration-500 group-hover:translate-x-2">
          <Scramble text={o.to} play={inView} duration={1100} />
        </p>

        <div className="flex items-center gap-3 md:justify-end">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-soft transition-transform duration-500 group-hover:rotate-[360deg]">
            <Icon className="h-[1.1rem] w-[1.1rem]" aria-hidden />
          </span>
          <span className="flex flex-col">
            <span className="chip !text-fg">{o.note}</span>
            <span className="mono mt-1.5 text-faint">{o.domain}</span>
          </span>
        </div>
      </div>
    </li>
  );
}

export function Optimize() {
  return (
    <section id="optimize" data-theme="paper" className="sheet">
      <div className="wrap">
        <Fade><span className="eyebrow"><b>02</b> What I optimize</span></Fade>
        <h2 className="display mt-6 max-w-[14ch] text-[clamp(3rem,8.6vw,8.6rem)]">
          <Split text={"I turn bottlenecks into *benchmarks.*"} stagger={0.06} scribble />
        </h2>
        <Fade delay={0.15} className="mt-8 max-w-xl">
          <p className="lede">
            Every row is a real before-and-after from production — the old way crossed out,
            the shipped way decoded in.
          </p>
        </Fade>

        <ul className="mt-16 border-t border-hair">
          {optimizations.map((o, i) => (
            <Row key={o.from} o={o} i={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
