"use client";

import { useEffect, useRef } from "react";
import { dsa } from "@/data/dsa";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { Odometer } from "@/components/ui2/Odometer";

type Cat = { label: string; color: string };
const CATS: Cat[] = [
  { label: "LeetCode · Easy", color: "#6a9a3f" },
  { label: "LeetCode · Medium", color: "#f6b93b" },
  { label: "LeetCode · Hard", color: "#ef4a1e" },
  { label: "GeeksforGeeks", color: "#f4eedf" },
];

function mulberry(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** One entry per solved problem, shuffled with a fixed seed so it's stable. */
const lc = dsa.platforms[0];
const gfg = dsa.platforms[1];
const POOL: number[] = (() => {
  const arr: number[] = [];
  lc.breakdown.forEach((b, i) => {
    for (let k = 0; k < b.value; k++) arr.push(i);
  });
  for (let k = 0; k < gfg.total; k++) arr.push(3);
  const r = mulberry(11);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
})();

/**
 * Every dot is one problem I've solved (368 on LeetCode, 844 on GfG). Dots pop
 * in as a wave on scroll-in; the pointer magnifies the ones near it.
 */
function DotField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const tip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const c = el.getContext("2d");
    if (!c) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let cols = 1;
    let gap = 14;
    const mouse = { x: -999, y: -999 };
    let started = reduced ? -99999 : -1;
    let visible = false;
    let raf = 0;
    let hovered = -1;

    const size = () => {
      const r = el.getBoundingClientRect();
      w = r.width;
      h = r.height;
      el.width = Math.floor(w * dpr);
      el.height = Math.floor(h * dpr);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      // choose a grid that fills the box with POOL.length cells
      gap = Math.sqrt((w * h) / POOL.length);
      cols = Math.max(1, Math.floor(w / gap));
      gap = w / cols;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(el);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && started < 0) started = performance.now();
    });
    io.observe(el);

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    const R = 110;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      c.clearRect(0, 0, w, h);
      const base = Math.max(1.6, gap * 0.2);
      let best = -1;
      let bestD = 1e9;
      for (let i = 0; i < POOL.length; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = col * gap + gap / 2;
        const y = row * gap + gap / 2;
        // entrance wave left → right with a little row stagger
        const appear = Math.max(0, Math.min(1, (now - started - col * 14 - row * 4) / 520));
        if (appear <= 0) continue;
        const dx = x - mouse.x;
        const dy = y - mouse.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        const k = d < R ? Math.pow(1 - d / R, 1.6) : 0;
        if (d < bestD && d < gap * 0.7) {
          bestD = d;
          best = i;
        }
        const r = base * appear * (1 + k * 2.6);
        // push neighbours away a touch (lens)
        const ox = d > 0.1 ? (dx / d) * k * 9 : 0;
        const oy = d > 0.1 ? (dy / d) * k * 9 : 0;
        c.globalAlpha = (0.5 + 0.5 * appear) * (k > 0.05 ? 1 : 0.82);
        c.fillStyle = CATS[POOL[i]].color;
        c.beginPath();
        c.arc(x + ox, y + oy, r, 0, Math.PI * 2);
        c.fill();
      }
      c.globalAlpha = 1;
      if (best !== hovered) {
        hovered = best;
        if (tip.current) {
          tip.current.textContent = best >= 0 ? CATS[POOL[best]].label : "Hover the field";
          tip.current.style.color = best >= 0 ? CATS[POOL[best]].color : "";
        }
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="relative">
      <canvas ref={canvas} aria-label={`${POOL.length} dots, one per solved problem`} role="img" className="block h-[min(58vh,34rem)] w-full" />
      <div ref={tip} className="mono pointer-events-none absolute bottom-3 right-3 rounded-full bg-[var(--bg)] px-3 py-1.5 text-mute shadow-[inset_0_0_0_1px_var(--hair)]">
        Hover the field
      </div>
    </div>
  );
}

export function Problems() {
  return (
    <section id="problems" data-theme="forest" className="sheet overflow-hidden">
      <div className="wrap">
        <Fade><span className="eyebrow"><b>09</b> Problem solving</span></Fade>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h2 className="display text-[clamp(3rem,9vw,9rem)]">
            <Split text={"1,200+\n*problems.*"} stagger={0.09} />
            <span className="display-md mt-3 block text-[clamp(1.6rem,3.4vw,3rem)] text-mute">Still solving.</span>
          </h2>
          <Fade className="max-w-md pb-2">
            <p className="lede">
              Every dot below is one problem — {lc.total} on LeetCode, {gfg.total} on GeeksforGeeks. The field is real data,
              not decoration.
            </p>
          </Fade>
        </div>

        <div className="mt-14 rounded-[2rem] bg-[var(--soft)] p-4 sm:p-6">
          <DotField />
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 px-2 pb-1">
            {CATS.map((c) => (
              <li key={c.label} className="mono flex items-center gap-2 text-mute">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />
                {c.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {dsa.platforms.map((p, i) => (
            <Fade key={p.id} delay={i * 0.1} y={30}>
              <div className="flex h-full flex-col justify-between gap-8 rounded-[1.6rem] border border-hair p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="mono text-mute">{p.name}</p>
                    <p className="display mt-3 text-[clamp(3.4rem,6vw,5.5rem)]">
                      <Odometer value={p.total} />
                    </p>
                    <p className="mono mt-1 text-faint">problems solved</p>
                  </div>
                  {p.id === "leetcode" ? (
                    <span className="chip !text-[var(--accent)]">{p.badge}</span>
                  ) : (
                    "codingScore" in p && (
                      <div className="text-right">
                        <p className="display text-4xl">{p.codingScore}</p>
                        <p className="mono mt-1 text-faint">coding score</p>
                      </div>
                    )
                  )}
                </div>
                {p.breakdown.length > 0 && (
                  <div className="grid grid-cols-3 gap-3">
                    {p.breakdown.map((b, k) => (
                      <div key={b.label}>
                        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--hair)]">
                          <div className="h-full rounded-full" style={{ width: `${(b.value / p.total) * 100 * 1.6}%`, background: CATS[k].color }} />
                        </div>
                        <p className="mt-2 text-xl font-semibold tabular-nums">{b.value}</p>
                        <p className="mono text-faint">{b.label}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}
