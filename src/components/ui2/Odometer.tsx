"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/cn";

const DIGITS = Array.from({ length: 20 }, (_, i) => i % 10);
/** Reel cell height in em — a little taller than the glyph so neighbours never peek in. */
const CELL = 1.14;

/**
 * Mechanical odometer: each digit is a reel that spins past a full rotation
 * before settling, staggered right-to-left like a real counter.
 * Non-digit characters (~ % + K ,) render statically.
 */
export function Odometer({
  value,
  prefix = "",
  suffix = "",
  className,
  duration = 1.7,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const chars = String(value).split("");

  return (
    <span ref={ref} className={cn("inline-flex items-baseline tabular-nums", className)} aria-label={`${prefix}${value}${suffix}`}>
      {prefix && <span aria-hidden>{prefix}</span>}
      <span aria-hidden className="inline-flex" style={{ lineHeight: 1 }}>
        {chars.map((c, i) => {
          const d = Number(c);
          return (
            <span key={i} className="relative inline-block overflow-hidden" style={{ height: `${CELL}em`, marginBlock: `${-(CELL - 1) / 2}em` }}>
              <motion.span
                className="flex flex-col"
                initial={{ y: "0em" }}
                animate={{ y: inView ? `${-(10 + d) * CELL}em` : "0em" }}
                transition={{
                  duration: duration + (chars.length - 1 - i) * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                  delay: 0.1,
                }}
              >
                {DIGITS.map((n, k) => (
                  <span key={k} className="flex items-center justify-center" style={{ height: `${CELL}em`, lineHeight: 1 }}>
                    {n}
                  </span>
                ))}
              </motion.span>
              {/* invisible spacer keeps the column width exact */}
              <span className="invisible block" style={{ height: 0 }}>{c}</span>
            </span>
          );
        })}
      </span>
      {suffix && <span aria-hidden>{suffix}</span>}
    </span>
  );
}
