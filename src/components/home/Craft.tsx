"use client";

import { useState } from "react";
import { skillCategories, mysqlDepth } from "@/data/skills";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { cn } from "@/lib/cn";

const DOTS = ["#ef4a1e", "#6a9a3f", "#f6b93b", "#8fb0d1", "#20366a", "#123021", "#ef4a1e", "#6a9a3f", "#f6b93b", "#20366a"];

const hash = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
};

const total = skillCategories.reduce((n, c) => n + c.items.length, 0);

/** MySQL as a capability, not a pill — a feature tile with its real dimensions. */
function MysqlCard() {
  return (
    <Fade y={40}>
      <div data-theme="forest" className="relative overflow-hidden rounded-[2rem] p-7 sm:p-10 lg:p-12">
        {/* animated storage stack */}
        <svg aria-hidden viewBox="0 0 200 200" className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 opacity-[0.16] sm:h-96 sm:w-96" fill="none" stroke="currentColor" strokeWidth="1.5">
          {[0, 1, 2, 3].map((i) => (
            <g key={i} style={{ animation: `float-y ${3 + i * 0.4}s ease-in-out ${i * 0.3}s infinite` }}>
              <ellipse cx="100" cy={50 + i * 34} rx="70" ry="20" />
              {i < 3 && <path d={`M30 ${50 + i * 34} v34 M170 ${50 + i * 34} v34`} />}
            </g>
          ))}
        </svg>
        <div className="relative grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <div>
            <span className="eyebrow"><b>★</b> Featured depth</span>
            <p className="display mt-5 text-[clamp(4rem,10vw,9rem)]">{mysqlDepth.name}</p>
            <p className="ital mt-2 text-[1.5rem] text-mute">a capability, not a checkbox.</p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-2xl bg-[var(--hair)] sm:grid-cols-2">
            {mysqlDepth.capabilities.map((c, i) => (
              <li key={c} className="group flex items-center gap-4 bg-[var(--bg)] p-5 transition-colors duration-500 hover:bg-accent sm:[&:last-child:nth-child(odd)]:col-span-2">
                <span className="mono text-accent transition-colors group-hover:text-[var(--accent-ink)]">0{i + 1}</span>
                <span className="display-md text-[1.15rem]">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Fade>
  );
}

export function Craft() {
  const [cat, setCat] = useState<string>("all");

  return (
    <section id="craft" data-theme="sand" className="sheet">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Fade><span className="eyebrow"><b>08</b> Craft</span></Fade>
            <h2 className="display mt-6 text-[clamp(3rem,9vw,9rem)]">
              <Split text={"The *stack.*"} stagger={0.09} scribble />
            </h2>
          </div>
          <Fade className="max-w-sm">
            <p className="lede">
              {total} tools across {skillCategories.length} categories — pinned like specimens. Pick a category to
              light up its labels.
            </p>
          </Fade>
        </div>

        <div className="mt-14">
          <MysqlCard />
        </div>

        {/* filter */}
        <div className="mt-14 flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
          {[{ id: "all", title: "All" }, ...skillCategories].map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={cat === c.id}
              onClick={() => setCat(c.id)}
              className={cn(
                "mono rounded-full px-4 py-2.5 transition-all duration-500",
                cat === c.id ? "bg-fg text-[var(--bg)]" : "shadow-[inset_0_0_0_1px_var(--hair)] hover:shadow-[inset_0_0_0_1px_var(--fg)]",
              )}
            >
              {c.title}
            </button>
          ))}
        </div>

        {/* specimen labels */}
        <ul className="mt-10 flex flex-wrap gap-x-3 gap-y-4">
          {skillCategories.flatMap((c, ci) =>
            c.items.map((item) => {
              const on = cat === "all" || cat === c.id;
              const rot = ((hash(item + c.id) % 9) - 4) * 0.55;
              return (
                <li
                  key={`${c.id}-${item}`}
                  className="spec"
                  data-on={on ? "1" : "0"}
                  style={{ ["--rot" as string]: `${rot}deg` }}
                >
                  <span className="spec-dot" style={{ background: DOTS[ci % DOTS.length] }} />
                  <span className="spec-name">{item}</span>
                  <span className="spec-cat mono">{c.title}</span>
                </li>
              );
            }),
          )}
        </ul>
      </div>

      <style>{`
        .spec { position: relative; display: inline-flex; align-items: center; gap: .65rem; padding: .7rem 1rem .7rem .85rem; border-radius: .7rem; background: var(--color-bone); color: var(--color-ink); box-shadow: 0 1px 0 rgba(18,26,18,.12), 0 8px 18px -12px rgba(18,26,18,.35); transform: rotate(var(--rot)); transition: transform .6s var(--ease-expo), opacity .5s, filter .5s; font-variation-settings: "wdth" 92, "opsz" 18; font-weight: 600; font-size: 1rem; }
        .spec::before { content: ""; position: absolute; left: -.3rem; top: 50%; width: .5rem; height: .5rem; margin-top: -.25rem; border-radius: 50%; background: var(--bg); box-shadow: inset 0 1px 1px rgba(0,0,0,.25); }
        .spec-dot { width: .6rem; height: .6rem; border-radius: 50%; flex: none; }
        .spec-cat { font-size: .56rem; opacity: .45; padding-left: .25rem; border-left: 1px solid rgba(18,26,18,.18); margin-left: .1rem; padding-block: .1rem; }
        .spec[data-on="0"] { opacity: .16; filter: grayscale(1); transform: rotate(var(--rot)) scale(.94); }
        .spec[data-on="1"]:hover { transform: rotate(0deg) translateY(-6px) scale(1.06); z-index: 2; }
      `}</style>
    </section>
  );
}
