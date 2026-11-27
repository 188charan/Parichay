"use client";

import Link from "next/link";
import { cn } from "@/lib/cn";

type Props = {
  children: string;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "line";
  external?: boolean;
  className?: string;
  arrow?: "up-right" | "down" | "none";
};

const Arrow = ({ kind }: { kind: "up-right" | "down" }) => (
  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {kind === "down" ? <path d="M8 2.5v11M3.5 9 8 13.5 12.5 9" /> : <path d="M4 12 12 4M5.5 4H12v6.5" />}
  </svg>
);

/** Pill button with a text-roll + arrow-spin hover. */
export function Btn({ children, href, onClick, variant = "solid", external, className, arrow = "up-right" }: Props) {
  const cls = cn("btn", variant === "solid" ? "btn-solid" : "btn-line", className);
  const inner = (
    <>
      <span className="roll" aria-hidden={false}>
        <span>{children}</span>
        <span aria-hidden>{children}</span>
      </span>
      {arrow !== "none" && (
        <span className="arrow" style={arrow === "down" ? { transform: "none" } : undefined}>
          <Arrow kind={arrow} />
        </span>
      )}
    </>
  );

  if (href && !external && href.startsWith("/")) {
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
