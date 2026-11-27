"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";

/**
 * Masked word-by-word headline reveal.
 *  - "*word*" renders in the italic serif accent.
 *  - "\n" breaks lines.
 *  - `when="view"` reveals on scroll-in; `when={boolean}` reveals when true
 *    (used by the hero, which waits for the loader).
 */
export function Split({
  text,
  as = "span",
  className,
  wordClassName,
  delay = 0,
  stagger = 0.05,
  when = "view",
  scribble = false,
}: {
  text: string;
  as?: "span" | "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  when?: "view" | boolean;
  /** Draw a hand-made underline beneath italic words. */
  scribble?: boolean;
}) {
  const Tag = motion[as];
  const plain = text.replace(/\*/g, "").replace(/\n/g, " ");
  const lines = text.split("\n");
  let n = 0;

  const animateProps =
    when === "view"
      ? { whileInView: "show", viewport: { once: true, margin: "0px 0px -12% 0px" } }
      : { animate: when ? "show" : "hide" };

  return (
    <Tag
      className={cn("block", className)}
      initial="hide"
      {...animateProps}
    >
      <span className="sr-only">{plain}</span>
      <span aria-hidden className="block">
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line
              .split(/(\*[^*]+\*)/g)
              .filter(Boolean)
              .flatMap((seg) => {
                const ital = seg.startsWith("*") && seg.endsWith("*");
                const clean = ital ? seg.slice(1, -1) : seg;
                return clean.split(" ").filter(Boolean).map((w) => ({ w, ital }));
              })
              .map(({ w, ital }, wi, arr) => {
                const i = n++;
                return (
                  <span key={`${li}-${wi}`} className={cn(scribble && ital && "relative inline-block")}>
                  <span className="mask">
                    <motion.span
                      className={cn("inline-block will-change-transform", ital && "ital", wordClassName)}
                      variants={{
                        hide: { y: "115%", rotate: 4 },
                        show: {
                          y: "0%",
                          rotate: 0,
                          transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: delay + i * stagger },
                        },
                      }}
                    >
                      {w}
                      {wi < arr.length - 1 ? " " : ""}
                    </motion.span>
                  </span>
                  {scribble && ital && (
                    <svg
                      viewBox="0 0 200 14"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute -bottom-[0.02em] left-0 h-[0.16em] w-full overflow-visible"
                      fill="none"
                      aria-hidden
                    >
                      <motion.path
                        d="M2 9 C 28 2, 52 13, 84 7 S 140 3, 198 8"
                        stroke="var(--accent)"
                        strokeWidth="5"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                        variants={{
                          hide: { pathLength: 0, opacity: 0 },
                          show: { pathLength: 1, opacity: 1, transition: { duration: 0.9, ease: [0.65, 0, 0.35, 1], delay: delay + i * stagger + 0.7 } },
                        }}
                      />
                    </svg>
                  )}
                  </span>
                );
              })}
          </span>
        ))}
      </span>
    </Tag>
  );
}
