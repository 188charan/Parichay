"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";

/** Fade + rise on scroll-in. `when` lets the hero gate it on the loader. */
export function Fade({
  children,
  className,
  delay = 0,
  y = 28,
  x = 0,
  when = "view",
  as = "div",
  blur = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  when?: "view" | boolean;
  as?: "div" | "li" | "p" | "span" | "section" | "article" | "dl" | "ul";
  blur?: boolean;
}) {
  const Tag = motion[as] as typeof motion.div;
  const anim =
    when === "view"
      ? { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } }
      : { animate: when ? "show" : "hide" };
  return (
    <Tag
      className={cn(className)}
      initial="hide"
      {...anim}
      variants={{
        hide: { opacity: 0, y, x, filter: blur ? "blur(10px)" : "blur(0px)" },
        show: {
          opacity: 1,
          y: 0,
          x: 0,
          filter: "blur(0px)",
          transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay },
        },
      }}
    >
      {children}
    </Tag>
  );
}
