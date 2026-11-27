"use client";

import { useEffect, useRef } from "react";

/**
 * Viewfinder cursor — a nod to the macro photography. Four corner brackets
 * trail the pointer; over anything interactive they "focus-lock", snapping to
 * the element's bounds like an autofocus box. Over [data-cursor="view"] media
 * the frame grows and shows a label. Enabled only on fine pointers.
 */
export function Cursor() {
  const frame = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const f = frame.current;
    const d = dot.current;
    const l = label.current;
    if (!fine || !f || !d || !l) return;

    document.documentElement.classList.add("has-cursor");

    let px = -200;
    let py = -200;
    let cx = px;
    let cy = py;
    let cw = 34;
    let ch = 34;
    let lockEl: HTMLElement | null = null;
    let mode: "free" | "lock" | "view" = "free";
    let down = false;
    let raf = 0;
    let visible = false;

    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!visible) {
        visible = true;
        cx = px;
        cy = py;
        f.style.opacity = "1";
        d.style.opacity = "1";
      }
      const t = e.target as HTMLElement | null;
      const view = t?.closest<HTMLElement>("[data-cursor]");
      const interactive = t?.closest<HTMLElement>(
        "a, button, summary, [role='button'], input, textarea, [data-lock]",
      );
      if (view && view.dataset.cursor !== "lock") {
        mode = "view";
        lockEl = null;
        l.textContent = view.dataset.cursorLabel || view.dataset.cursor || "";
      } else if (interactive) {
        mode = "lock";
        lockEl = interactive;
      } else {
        mode = "free";
        lockEl = null;
      }
      const surface = t?.closest<HTMLElement>("[data-theme]");
      f.dataset.on = surface?.dataset.theme ?? "paper";
      f.dataset.mode = mode;
    };

    const onDown = () => {
      down = true;
    };
    const onUp = () => {
      down = false;
    };
    const onLeave = () => {
      visible = false;
      f.style.opacity = "0";
      d.style.opacity = "0";
    };

    const tick = () => {
      let tx = px;
      let ty = py;
      let tw = 34;
      let th = 34;

      if (mode === "lock" && lockEl && lockEl.isConnected) {
        const r = lockEl.getBoundingClientRect();
        if (r.width < 700 && r.height < 400) {
          const pad = 8;
          tx = r.left + r.width / 2;
          ty = r.top + r.height / 2;
          tw = r.width + pad * 2;
          th = r.height + pad * 2;
        } else {
          tw = 52;
          th = 52;
        }
      } else if (mode === "view") {
        tw = 92;
        th = 92;
      }
      if (down) {
        tw *= 0.82;
        th *= 0.82;
      }

      const k = reduced ? 1 : 0.2;
      cx += (tx - cx) * k;
      cy += (ty - cy) * k;
      cw += (tw - cw) * k;
      ch += (th - ch) * k;

      f.style.transform = `translate3d(${cx - cw / 2}px, ${cy - ch / 2}px, 0)`;
      f.style.width = `${cw}px`;
      f.style.height = `${ch}px`;
      d.style.transform = `translate3d(${px - 3}px, ${py - 3}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={frame}
        data-chrome
        aria-hidden
        className="vf pointer-events-none fixed left-0 top-0 z-[300] opacity-0"
        style={{ width: 34, height: 34 }}
      >
        <i className="c tl" />
        <i className="c tr" />
        <i className="c bl" />
        <i className="c br" />
        <span ref={label} className="vf-label mono" />
      </div>
      <div
        ref={dot}
        data-chrome
        aria-hidden
        className="vf-dot pointer-events-none fixed left-0 top-0 z-[300] opacity-0"
      />
      <style>{`
        .vf { --vf: var(--color-ember); transition: opacity .25s; }
        .vf[data-on="ember"] { --vf: var(--color-ink); }
        .vf[data-on="sun"] { --vf: var(--color-ink); }
        .vf .c { position:absolute; width:10px; height:10px; border:2px solid var(--vf); transition: width .3s var(--ease-expo), height .3s var(--ease-expo), border-color .2s; }
        .vf .tl { left:0; top:0; border-right:0; border-bottom:0; border-top-left-radius:3px; }
        .vf .tr { right:0; top:0; border-left:0; border-bottom:0; border-top-right-radius:3px; }
        .vf .bl { left:0; bottom:0; border-right:0; border-top:0; border-bottom-left-radius:3px; }
        .vf .br { right:0; bottom:0; border-left:0; border-top:0; border-bottom-right-radius:3px; }
        .vf[data-mode="lock"] .c { width:12px; height:12px; }
        .vf[data-mode="view"] .c { width:16px; height:16px; }
        .vf[data-mode="view"] { --vf: #fff; }
        .vf-label { position:absolute; inset:0; display:grid; place-items:center; color:#fff; font-size:.6rem; letter-spacing:.16em; opacity:0; transition: opacity .25s; text-shadow: 0 1px 8px rgba(0,0,0,.5); }
        .vf[data-mode="view"] .vf-label { opacity:1; }
        .vf-dot { width:6px; height:6px; border-radius:50%; background: var(--color-ember); transition: opacity .25s; mix-blend-mode: normal; }
        .vf[data-on="ember"] ~ .vf-dot, .vf[data-on="sun"] ~ .vf-dot { background: var(--color-ink); }
        .vf[data-mode="view"] ~ .vf-dot { opacity: 0 !important; }
      `}</style>
    </>
  );
}
