"use client";

import { useEffect, useRef } from "react";
import { camps } from "@/data/nav";
import { themeElementAt } from "@/lib/theme";
import { scrollToId } from "@/lib/lenisInstance";

const MAX_ALT = 1800; // metres — purely a scroll readout

/**
 * Right-edge altimeter HUD. A measuring-tape ruler slides as you scroll,
 * with a live "elevation" readout and the current camp. Recolours itself to
 * stay legible over whichever section is beneath it.
 */
export function Altimeter() {
  const root = useRef<HTMLDivElement>(null);
  const tape = useRef<HTMLDivElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const campLabel = useRef<HTMLSpanElement>(null);
  const campIdx = useRef<HTMLSpanElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const dots = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    document.documentElement.classList.add("has-hud");
    let raf = 0;
    let lastIdx = -1;

    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / max));

      if (tape.current) tape.current.style.backgroundPositionY = `${window.scrollY * 0.22}px`;
      if (readout.current) readout.current.textContent = Math.round(p * MAX_ALT).toLocaleString("en-IN");
      if (fill.current) fill.current.style.transform = `scaleY(${p})`;

      // current camp = the section crossing 45% of the viewport
      const y = window.innerHeight * 0.45;
      let idx = 0;
      camps.forEach((c, i) => {
        const s = document.getElementById(c.id);
        if (!s) return;
        if (s.getBoundingClientRect().top <= y) idx = i;
      });
      if (idx !== lastIdx) {
        lastIdx = idx;
        if (campLabel.current) campLabel.current.textContent = camps[idx].label;
        if (campIdx.current) campIdx.current.textContent = String(idx + 1).padStart(2, "0");
        dots.current.forEach((d, i) => d && d.setAttribute("data-on", i === idx ? "1" : "0"));
      }

      const surface = themeElementAt(window.innerWidth - 40, window.innerHeight / 2);
      if (surface) {
        const cs = getComputedStyle(surface);
        el.style.setProperty("--hud-fg", cs.getPropertyValue("--fg").trim());
        el.style.setProperty("--hud-accent", cs.getPropertyValue("--accent").trim());
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    const t = window.setTimeout(update, 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      document.documentElement.classList.remove("has-hud");
      window.clearTimeout(t);
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={root}
      data-chrome
      aria-label="Scroll progress"
      className="pointer-events-none fixed bottom-0 right-0 top-0 z-[80] hidden w-24 items-center justify-end pr-5 lg:flex"
      style={{ color: "var(--hud-fg, var(--color-ink))" }}
    >
      {/* ruler */}
      <div className="relative h-[62vh] w-16">
        <div
          ref={tape}
          className="absolute inset-y-0 right-0 w-5 opacity-70"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, currentColor 0 1px, transparent 1px 10px), repeating-linear-gradient(to bottom, currentColor 0 1px, transparent 1px 50px)",
            backgroundSize: "9px 10px, 18px 50px",
            backgroundRepeat: "repeat-y, repeat-y",
            backgroundPosition: "right 0 top 0, right 0 top 0",
            maskImage: "linear-gradient(to bottom, transparent, #000 22%, #000 78%, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 22%, #000 78%, transparent)",
          }}
        />
        {/* indicator */}
        <div className="absolute right-0 top-1/2 flex -translate-y-1/2 items-center gap-2">
          <div className="flex flex-col items-end leading-none">
            <span className="mono text-[0.58rem] opacity-60">ELEV&nbsp;M</span>
            <span ref={readout} className="mono mt-0.5 text-[0.78rem] font-medium tabular-nums">0</span>
          </div>
          <span
            className="block h-px w-7"
            style={{ background: "var(--hud-accent, var(--color-ember))", boxShadow: "0 0 0 0.5px var(--hud-accent, var(--color-ember))" }}
          />
        </div>
      </div>

      {/* camp readout + progress line */}
      <div className="absolute bottom-7 right-5 flex flex-col items-end gap-2">
        <span className="mono text-[0.58rem] opacity-60">
          CAMP <span ref={campIdx}>01</span>/{String(camps.length).padStart(2, "0")}
        </span>
        <span ref={campLabel} className="mono text-[0.7rem] font-medium">Base camp</span>
        <span className="relative mt-1 block h-16 w-px opacity-80" style={{ background: "color-mix(in oklab, currentColor 20%, transparent)" }}>
          <span
            ref={fill}
            className="absolute inset-0 origin-top"
            style={{ background: "var(--hud-accent, var(--color-ember))", transform: "scaleY(0)" }}
          />
        </span>
      </div>

      {/* camp dots (clickable) */}
      <div className="pointer-events-auto absolute left-1/2 top-24 hidden -translate-x-1/2 flex-col gap-[7px] xl:flex" style={{ left: "auto", right: "1.55rem", transform: "none" }}>
        {camps.map((c, i) => (
          <button
            key={c.id}
            ref={(n) => {
              dots.current[i] = n;
            }}
            data-on={i === 0 ? "1" : "0"}
            onClick={() => scrollToId(c.id)}
            aria-label={`Go to ${c.label}`}
            title={c.label}
            className="hud-dot block h-[5px] w-[5px] rounded-full"
          />
        ))}
      </div>
      <style>{`
        .hud-dot { background: currentColor; opacity: .3; transition: transform .35s var(--ease-expo), opacity .3s, background .3s; }
        .hud-dot:hover { opacity: .8; transform: scale(1.8); }
        .hud-dot[data-on="1"] { opacity: 1; transform: scale(1.9); background: var(--hud-accent, var(--color-ember)); }
      `}</style>
    </div>
  );
}
