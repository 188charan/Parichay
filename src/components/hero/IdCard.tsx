"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { profile } from "@/data/profile";

/** Deterministic barcode from the name — decorative, SSR-safe. */
const BARS = (() => {
  const src = "CHARAN N N · PARICHAY";
  const out: { x: number; w: number }[] = [];
  let x = 0;
  for (let i = 0; i < src.length * 2; i++) {
    const c = src.charCodeAt(i % src.length) + i * 7;
    const w = (c % 4) + 1;
    if (i % 2 === 0) out.push({ x, w });
    x += w + 1.5;
  }
  return { bars: out, width: x };
})();

/**
 * Parichay = "introduction" / identity. A hanging ID card on a lanyard with
 * real pendulum physics: it swings in on load, settles, and can be grabbed
 * and flung. The pointer also tilts it in 3D and drags a holographic sheen.
 */
export function IdCard({ hang = true }: { hang?: boolean }) {
  const outer = useRef<HTMLDivElement>(null);
  const pivot = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = pivot.current;
    const c = card.current;
    if (!el || !c) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---- 3D tilt + sheen (always) ---- */
    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      c.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      c.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      c.style.setProperty("--ry", `${((px - 0.5) * 16).toFixed(2)}deg`);
      c.style.setProperty("--rx", `${((0.5 - py) * 12).toFixed(2)}deg`);
    };
    const onEnter = () => c.style.setProperty("--sheen", "0.42");
    const onLeave = () => {
      c.style.setProperty("--ry", "0deg");
      c.style.setProperty("--rx", "0deg");
      c.style.setProperty("--sheen", "0");
    };
    c.addEventListener("pointerenter", onEnter);
    c.addEventListener("pointermove", onMove);
    c.addEventListener("pointerleave", onLeave);

    if (!hang || reduced) {
      return () => {
        c.removeEventListener("pointerenter", onEnter);
        c.removeEventListener("pointermove", onMove);
        c.removeEventListener("pointerleave", onLeave);
      };
    }

    /* ---- pendulum ---- */
    let theta = 17; // deg — swings in from the right
    let omega = 0; // deg/s
    let dragging = false;
    let last = performance.now();
    let prevTheta = theta;
    let raf = 0;
    const K = 26; // stiffness
    const C = 1.5; // damping
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      if (!visible) return;
      if (!dragging) {
        const breeze = Math.sin(now / 1300) * 1.1;
        const a = -K * theta - C * omega + breeze;
        omega += a * dt;
        theta += omega * dt;
      }
      el.style.transform = `rotate(${theta.toFixed(3)}deg)`;
    };
    raf = requestAnimationFrame(frame);

    const origin = () => {
      // the non-rotating wrapper's top-centre is the true pivot
      const r = (outer.current ?? el).getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top };
    };
    const onDown = (e: PointerEvent) => {
      dragging = true;
      omega = 0;
      prevTheta = theta;
      c.setPointerCapture(e.pointerId);
      c.style.cursor = "grabbing";
    };
    const onDrag = (e: PointerEvent) => {
      if (!dragging) return;
      const o = origin();
      const dx = e.clientX - o.x;
      const dy = Math.max(120, e.clientY - o.y);
      const next = Math.max(-38, Math.min(38, (Math.atan2(dx, dy) * 180) / Math.PI));
      const now = performance.now();
      const dt = Math.max(0.008, (now - last) / 1000);
      omega = (next - prevTheta) / dt;
      prevTheta = next;
      theta = next;
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      omega = Math.max(-260, Math.min(260, omega));
      c.style.cursor = "";
    };
    c.addEventListener("pointerdown", onDown);
    c.addEventListener("pointermove", onDrag);
    c.addEventListener("pointerup", onUp);
    c.addEventListener("pointercancel", onUp);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      c.removeEventListener("pointerenter", onEnter);
      c.removeEventListener("pointermove", onMove);
      c.removeEventListener("pointerleave", onLeave);
      c.removeEventListener("pointerdown", onDown);
      c.removeEventListener("pointermove", onDrag);
      c.removeEventListener("pointerup", onUp);
      c.removeEventListener("pointercancel", onUp);
    };
  }, [hang]);

  return (
    <div ref={outer} className="relative">
    <div
      ref={pivot}
      className="relative flex flex-col items-center"
      style={{ transformOrigin: "50% 0", willChange: "transform" }}
    >
      {/* lanyard */}
      {hang && (
        <div
          aria-hidden
          className="relative h-[clamp(7rem,22vh,15rem)] w-7 overflow-hidden"
          style={{
            background:
              "repeating-linear-gradient(to bottom, var(--color-ember) 0 22px, #d63e14 22px 24px)",
            boxShadow: "inset 3px 0 0 rgba(255,255,255,.18), inset -3px 0 0 rgba(0,0,0,.18)",
          }}
        >
          <span className="mono absolute inset-0 flex items-center justify-center text-[0.55rem] font-bold tracking-[0.3em] text-white/85" style={{ writingMode: "vertical-rl" }}>
            PARICHAY · परिचय · PARICHAY
          </span>
        </div>
      )}
      {/* clip */}
      {hang && (
        <div aria-hidden className="relative z-10 -mb-3 h-7 w-11 rounded-md" style={{ background: "linear-gradient(135deg,#f3f3ef,#9a9a94 55%,#e9e9e4)", boxShadow: "0 3px 6px rgba(0,0,0,.25)" }}>
          <span className="absolute left-1/2 top-1/2 h-2.5 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2c2c28]" />
        </div>
      )}

      {/* card */}
      <div style={{ perspective: "1000px" }}>
        <div
          ref={card}
          data-theme="forest"
          data-cursor={hang ? "view" : undefined}
          data-cursor-label={hang ? "DRAG" : undefined}
          className="relative w-[clamp(15rem,23vw,19.5rem)] select-none overflow-hidden rounded-[1.6rem] p-[1.1rem] pb-4 shadow-[0_40px_60px_-25px_rgba(18,26,18,0.55),0_8px_18px_-8px_rgba(18,26,18,.4)]"
          style={{
            transform: "rotateY(var(--ry,0deg)) rotateX(var(--rx,0deg))",
            transition: "transform .25s ease-out",
            touchAction: hang ? "none" : "auto",
            background:
              "radial-gradient(120% 70% at 50% 0%, #1f5a40 0%, var(--color-forest) 62%)",
          }}
        >
          {/* holo sheen */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-20 mix-blend-color-dodge"
            style={{
              opacity: "var(--sheen, 0)",
              transition: "opacity .35s",
              background:
                "radial-gradient(circle at var(--mx,30%) var(--my,20%), rgba(255,255,255,.95), transparent 38%), conic-gradient(from 210deg at var(--mx,30%) var(--my,20%), #ff6ec7, #ffd86e, #6effc2, #6ec8ff, #c86eff, #ff6ec7)",
              filter: "blur(18px) saturate(1.4)",
            }}
          />
          {/* contour pattern */}
          <svg aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 opacity-[0.12]" viewBox="0 0 200 200" fill="none" stroke="#f4eedf">
            {Array.from({ length: 9 }, (_, i) => (
              <ellipse key={i} cx="100" cy="100" rx={14 + i * 10} ry={10 + i * 8} transform={`rotate(${i * 9} 100 100)`} />
            ))}
          </svg>

          <div className="relative z-10 flex items-center justify-between">
            <span className="mono text-[0.6rem] text-[#f4eedf]/70">Parichay · Identity</span>
            <span className="deva text-sm text-sun">परिचय</span>
          </div>

          {/* photo */}
          <div className="relative z-10 mx-auto mt-4 aspect-square w-[78%] overflow-hidden rounded-full ring-2 ring-sun/80 ring-offset-4 ring-offset-forest">
            <Image
              src={profile.avatar}
              alt="Illustrated portrait of Charan N N"
              fill
              sizes="260px"
              priority
              className="object-cover"
              style={{ transform: "scale(1.12)" }}
              draggable={false}
            />
          </div>

          <div className="relative z-10 mt-4">
            <p className="display text-[clamp(1.9rem,2.7vw,2.6rem)] text-[#f4eedf]">CHARAN N N</p>
            <p className="mt-1.5 text-sm font-medium text-[#f4eedf]/85">{profile.title}</p>
            <p className="mono mt-0.5 text-[0.6rem] text-sun">{profile.positioning}</p>
          </div>

          <div className="relative z-10 mt-4 grid grid-cols-3 gap-2 border-t border-[#f4eedf]/15 pt-3">
            {[
              ["Base", "Bengaluru"],
              ["Since", "Mar ’25"],
              ["Exp.", `${profile.experienceYears} yrs`],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="mono text-[0.5rem] text-[#f4eedf]/50">{k}</p>
                <p className="mt-0.5 text-[0.78rem] font-semibold text-[#f4eedf]">{v}</p>
              </div>
            ))}
          </div>

          <div className="relative z-10 mt-4 flex items-end justify-between gap-3">
            <svg viewBox={`0 0 ${BARS.width} 22`} className="h-6 flex-1" preserveAspectRatio="none" aria-hidden>
              {BARS.bars.map((b, i) => (
                <rect key={i} x={b.x} y="0" width={b.w} height="22" fill="#f4eedf" opacity="0.9" />
              ))}
            </svg>
            <span className="mono flex shrink-0 items-center gap-1.5 rounded-full border border-sun/60 px-2 py-1 text-[0.5rem] text-sun">
              <span className="h-1.5 w-1.5 rounded-full bg-sun" />
              Face + Voice ✓
            </span>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
