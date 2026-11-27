import { cn } from "@/lib/cn";
import type { CSSProperties } from "react";

/** Infinite horizontal ticker. Content is duplicated for a seamless loop. */
export function Marquee({
  children,
  speed = 40,
  reverse = false,
  className,
}: {
  children: React.ReactNode;
  speed?: number;
  reverse?: boolean;
  className?: string;
}) {
  const style = {
    "--marquee-speed": `${speed}s`,
    animationDirection: reverse ? "reverse" : "normal",
  } as CSSProperties;
  return (
    <div className={cn("marquee-host overflow-hidden", className)}>
      <div className="marquee" style={style}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
