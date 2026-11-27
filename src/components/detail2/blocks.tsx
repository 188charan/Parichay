"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/cn";
import type { FlowStep } from "@/data/caseStudies";

export type Theme = "paper" | "bone" | "sand" | "ink" | "forest" | "ember" | "sun";

/** A themed, overlapping "sheet" section. */
export function Sect({
  theme,
  children,
  className,
  id,
  flush,
}: {
  theme: Theme;
  children: React.ReactNode;
  className?: string;
  id?: string;
  flush?: boolean;
}) {
  return (
    <section id={id} data-theme={theme} className={cn(flush ? "pad-section" : "sheet", className)}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function Label({ n, children, className }: { n?: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow", className)}>
      {n && <b>{n}</b>}
      {children}
    </p>
  );
}

/** Number that counts up when scrolled into view. */
export function CountTo({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.8,
  separator = false,
  className,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  separator?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (x) => setV(x),
    });
    return () => c.stop();
  }, [inView, value, duration]);
  const shown = separator ? v.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : v.toFixed(decimals);
  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {shown}
      {suffix}
    </span>
  );
}

const NODE: Record<string, string> = {
  start: "bg-accent",
  process: "bg-soft border border-hair text-fg",
  success: "bg-[var(--color-moss)] text-[var(--color-ink)]",
  danger: "bg-ember text-white",
  decision: "bg-sun text-[var(--color-ink)]",
};
export const nodeClass = (e?: string) => NODE[e ?? "process"] ?? NODE.process;

/**
 * Vertical pipeline: the spine draws as you scroll, nodes light as the line
 * reaches them, and data dots travel down the spine.
 */
export function PipelineV({ steps, className, numbered = true }: { steps: FlowStep[]; className?: string; numbered?: boolean }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <ol ref={ref} className={cn("relative flex flex-col", className)}>
      <span aria-hidden className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-hair" />
      <motion.span aria-hidden className="absolute left-[1.35rem] top-6 w-[2px] -translate-x-[0.5px] bg-accent" style={{ height: h, maxHeight: "calc(100% - 3rem)" }} />
      {/* travelling data dots */}
      <span aria-hidden className="pointer-events-none absolute bottom-6 left-[1.35rem] top-6 w-px">
        {[0, 1, 2].map((i) => (
          <i
            key={i}
            className="absolute -left-[3px] block h-[7px] w-[7px] rounded-full bg-accent"
            style={{ animation: `dot-fall 3.6s linear ${i * 1.2}s infinite` }}
          />
        ))}
      </span>
      {steps.map((s, i) => (
        <motion.li
          key={s.label}
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="group relative flex items-center gap-5 py-3.5 sm:gap-7"
        >
          <span className={cn("relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full font-mono text-[0.72rem] font-medium transition-transform duration-500 group-hover:scale-110", nodeClass(s.emphasis))}>
            {numbered ? String(i + 1).padStart(2, "0") : "•"}
          </span>
          <span className="display-md text-[clamp(1.35rem,2.6vw,2.2rem)] transition-transform duration-500 group-hover:translate-x-2">{s.label}</span>
        </motion.li>
      ))}
    </ol>
  );
}

/**
 * Horizontal chain with a pulse that steps through each node in turn.
 * Wraps to a vertical stack on small screens.
 */
export function ChainPulse({
  steps,
  interval = 1100,
  size = "md",
  className,
  hold = 1,
}: {
  steps: FlowStep[];
  interval?: number;
  size?: "md" | "lg";
  className?: string;
  hold?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -10% 0px" });
  const [active, setActive] = useState(-1);

  useEffect(() => {
    if (!inView) return;
    let i = -1;
    const id = window.setInterval(() => {
      i = (i + 1) % (steps.length + hold);
      setActive(i >= steps.length ? -1 : i);
    }, interval);
    return () => window.clearInterval(id);
  }, [inView, interval, steps.length, hold]);

  return (
    <div ref={ref} className={cn("flex flex-col items-stretch gap-2 md:flex-row md:flex-wrap md:items-center", className)}>
      {steps.map((s, i) => {
        const on = i === active;
        const passed = active > i;
        return (
          <div key={s.label} className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
            <motion.div
              animate={{ scale: on ? 1.06 : 1, y: on ? -4 : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={cn(
                "relative rounded-2xl px-5 py-4 text-center transition-[box-shadow,filter] duration-500",
                size === "lg" ? "text-lg" : "text-[0.95rem]",
                nodeClass(s.emphasis),
                !on && !passed && active >= 0 && "opacity-60",
              )}
              style={{ boxShadow: on ? "0 18px 40px -14px color-mix(in oklab, var(--accent) 80%, transparent)" : undefined, fontWeight: 600 }}
            >
              <span className="mono mb-1 block !text-[0.6rem] opacity-70">{String(i + 1).padStart(2, "0")}</span>
              {s.label}
              {on && <span aria-hidden className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-accent" style={{ animation: "ping-ring 1s ease-out infinite" }} />}
            </motion.div>
            {i < steps.length - 1 && (
              <span aria-hidden className="relative mx-auto h-6 w-px bg-hair md:mx-0 md:h-px md:w-8">
                <motion.span
                  className="absolute inset-0 bg-accent"
                  style={{ transformOrigin: "left center" }}
                  animate={{ scaleX: passed || on ? 1 : 0, scaleY: 1 }}
                  transition={{ duration: 0.4 }}
                />
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function Bullets({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-col", className)}>
      {items.map((t, i) => (
        <motion.li
          key={t}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ delay: i * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex gap-4 border-b border-hair py-4 first:border-t"
        >
          <span className="mono mt-1 text-accent">{String(i + 1).padStart(2, "0")}</span>
          <span className="text-[1.05rem] leading-snug">{t}</span>
        </motion.li>
      ))}
    </ul>
  );
}

export function Chip({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("chip", className)}>{children}</span>;
}
