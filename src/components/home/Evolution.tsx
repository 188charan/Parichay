"use client";

import { useEffect, useRef, useState } from "react";
import { evolutionPairs, systemEvolutionCopy, evolutionMetrics } from "@/data/systemEvolution";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { Fade } from "@/components/ui2/Fade";
import { cn } from "@/lib/cn";

/* ---------- needle field: chaos → order ---------- */
type P = { x: number; y: number; a: number; ph: number; sp: number; sd: number };

function mulberry(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const lerp = (a: number, b: number, t: number) => a + (a === b ? 0 : (b - a) * t);
const COLORS = [
  [239, 74, 30],
  [243, 130, 40],
  [246, 185, 59],
  [160, 170, 60],
  [90, 140, 70],
  [40, 100, 70],
  [27, 74, 51],
  [18, 48, 33],
];

/**
 * "From complexity to clarity" — a field of thousands of needles. At scroll 0
 * they spin and jitter in ember-coloured chaos; as you scroll a clarity front
 * sweeps left → right and every needle snaps into smooth, forest-green
 * streamlines. The pointer acts as a magnet. Scroll-scrubbed + pinned.
 */
export function Evolution() {
  const sec = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const prog = useRef(0);
  const [resolved, setResolved] = useState(0);

  useEffect(() => {
    const el = canvas.current;
    const host = pin.current;
    if (!el || !host) return;
    const ctx2d = el.getContext("2d");
    if (!ctx2d) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) prog.current = 1;

    let w = 0;
    let h = 0;
    let spacing = 24;
    let parts: P[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const build = () => {
      const r = host.getBoundingClientRect();
      w = r.width;
      h = r.height;
      el.width = Math.floor(w * dpr);
      el.height = Math.floor(h * dpr);
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      spacing = Math.max(20, Math.min(30, w / 44));
      const rnd = mulberry(7);
      const cols = Math.ceil(w / spacing) + 1;
      const rows = Math.ceil(h / spacing) + 1;
      parts = [];
      for (let i = 0; i < cols; i++)
        for (let j = 0; j < rows; j++)
          parts.push({
            x: i * spacing + (rnd() - 0.5) * 6,
            y: j * spacing + (rnd() - 0.5) * 6,
            a: rnd() * Math.PI * 2,
            ph: rnd() * Math.PI * 2,
            sp: 0.5 + rnd() * 1.6,
            sd: rnd() > 0.5 ? 1 : -1,
          });
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(host);

    const mouse = { x: -999, y: -999 };
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(host);

    const BUCKETS = COLORS.length;
    let raf = 0;
    const t0 = performance.now();
    const R = 150;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      const tau = reduced ? 3 : (now - t0) / 1000;
      const t = prog.current;
      const fr = t * 1.3 - 0.02; // clarity front (normalised x)
      ctx2d.clearRect(0, 0, w, h);

      const paths: Path2D[] = Array.from({ length: BUCKETS }, () => new Path2D());
      for (const p of parts) {
        const x01 = p.x / w;
        const y01 = p.y / h;
        const o = Math.max(0, Math.min(1, (fr - x01) / 0.22));
        const jit = (1 - o) * spacing * 0.5;
        const px = p.x + Math.cos(tau * p.sp + p.ph) * jit;
        const py = p.y + Math.sin(tau * p.sp * 1.3 + p.ph) * jit;
        const thetaC = p.a + Math.sin(tau * p.sp + p.ph) * 2.4 + tau * p.sd * 0.9;
        const thetaO = 0.42 * Math.sin(x01 * 5.2 + y01 * 3.1) + 0.22 * Math.sin(y01 * 8.3 - x01 * 2);
        let th = lerp(thetaO, thetaC, 1 - o);

        const dx = px - mouse.x;
        const dy = py - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < R * R) {
          const infl = Math.pow(1 - Math.sqrt(d2) / R, 2) * 0.9;
          const target = Math.atan2(-dy, -dx);
          const diff = Math.atan2(Math.sin(target - th), Math.cos(target - th));
          th += diff * infl;
        }
        const len = lerp(spacing * 0.32, spacing * 1.05, o);
        const cx = Math.cos(th) * len * 0.5;
        const cy = Math.sin(th) * len * 0.5;
        const b = Math.min(BUCKETS - 1, Math.floor(o * (BUCKETS - 0.001)));
        paths[b].moveTo(px - cx, py - cy);
        paths[b].lineTo(px + cx, py + cy);
      }
      ctx2d.lineCap = "round";
      ctx2d.lineWidth = 1.7;
      for (let b = 0; b < BUCKETS; b++) {
        const [r, g, bl] = COLORS[b];
        ctx2d.strokeStyle = `rgba(${r},${g},${bl},${0.85 - b * 0.04})`;
        ctx2d.stroke(paths[b]);
      }

      if (front.current) {
        const fx = Math.max(0, Math.min(1, fr)) * w;
        front.current.style.transform = `translateX(${fx}px)`;
        front.current.style.opacity = t > 0.02 && t < 0.94 ? "1" : "0";
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  /* pinned scroll scrub */
  useEffect(() => {
    const s = sec.current;
    const p = pin.current;
    if (!s || !p) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = window.setTimeout(() => setResolved(evolutionPairs.length), 0);
      return () => window.clearTimeout(t);
    }
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: p,
        start: "top top",
        end: "+=280%",
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          prog.current = self.progress;
          const n = Math.max(0, Math.min(evolutionPairs.length, Math.floor((self.progress - 0.05) / 0.13)));
          setResolved((prev) => (prev === n ? prev : n));
          if (endRef.current) {
            const k = Math.max(0, Math.min(1, (self.progress - 0.86) / 0.1));
            endRef.current.style.opacity = String(k);
            endRef.current.style.transform = `translateY(${(1 - k) * 24}px)`;
          }
        },
      });
    }, s);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="evolution"
      ref={sec}
      data-theme="bone"
      className="relative -mt-[clamp(1.5rem,3.5vw,3rem)] rounded-t-[clamp(1.5rem,3.5vw,3rem)]"
    >
      <div ref={pin} className="relative h-[100svh] min-h-[640px] overflow-hidden rounded-t-[inherit]">
        <canvas ref={canvas} aria-hidden className="absolute inset-0 h-full w-full" />
        {/* legibility veil behind copy (phones: broad wash) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 lg:hidden"
          style={{ background: "linear-gradient(to bottom, color-mix(in oklab, var(--bg) 88%, transparent) 0%, color-mix(in oklab, var(--bg) 78%, transparent) 60%, transparent 92%)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden lg:block"
          style={{
            background:
              "radial-gradient(60% 55% at 22% 30%, color-mix(in oklab, var(--bg) 92%, transparent), transparent 70%), linear-gradient(to top, color-mix(in oklab, var(--bg) 85%, transparent), transparent 40%)",
          }}
        />
        <div ref={front} aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-px bg-accent opacity-0">
          <span className="mono absolute left-3 top-24 whitespace-nowrap text-accent">Clarity front →</span>
        </div>

        <div className="wrap relative z-10 flex h-full flex-col justify-between pb-[calc(2rem+clamp(1.5rem,3.5vw,3rem))] pt-28 sm:pt-32">
          <div>
            <Fade><span className="eyebrow"><b>06</b> {systemEvolutionCopy.eyebrow}</span></Fade>
            <h2 className="display mt-5 text-[clamp(2.8rem,7.4vw,7.4rem)]">
              {systemEvolutionCopy.heading[0]}
              <br />
              TO <span className="ital normal-case">clarity.</span>
            </h2>
            <p className="lede mt-5 max-w-md">{systemEvolutionCopy.supporting}</p>
          </div>

          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <ul className="grid max-w-xl gap-1.5" aria-label="Problems resolved">
              {evolutionPairs.map((pr, i) => {
                const done = i < resolved;
                const active = i === resolved;
                return (
                  <li
                    key={pr.id}
                    className={cn(
                      "flex items-center gap-3 text-[0.95rem] transition-all duration-500",
                      done ? "opacity-100" : active ? "opacity-100" : "opacity-35",
                    )}
                  >
                    <span
                      className={cn(
                        "grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[0.6rem] transition-all duration-500",
                        done ? "border-accent bg-accent text-[var(--accent-ink)]" : "border-[var(--hair)]",
                        active && "border-accent",
                      )}
                    >
                      {done ? "✓" : ""}
                    </span>
                    <span className={cn("transition-all duration-500", done && "text-faint line-through decoration-accent decoration-2")}>
                      {pr.problem}
                    </span>
                    <span className="text-faint">→</span>
                    <span className={cn("font-semibold transition-colors duration-500", done && "text-accent")}>{pr.output}</span>
                  </li>
                );
              })}
            </ul>

            <div ref={endRef} className="max-w-md opacity-0" style={{ transform: "translateY(24px)" }}>
              <p className="ital text-[clamp(1.6rem,3vw,2.5rem)] leading-tight">
                {systemEvolutionCopy.closing[0]} <span className="text-accent">{systemEvolutionCopy.closing[1]}</span>
              </p>
              <dl className="mt-5 grid grid-cols-4 gap-3 border-t border-hair pt-4">
                {evolutionMetrics.map((m) => (
                  <div key={m.label}>
                    <dt className="display text-[clamp(1.2rem,2vw,1.8rem)]">{m.value}</dt>
                    <dd className="mono mt-1 !text-[0.56rem] !normal-case !tracking-normal text-mute">{m.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
