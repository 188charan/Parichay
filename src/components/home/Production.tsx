"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { spense, deliveryPhases } from "@/data/experience";
import { spenseSystems } from "@/data/caseStudies";
import { getSystemDetail } from "@/data/detailPages";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { GLYPHS, GlyphStyles } from "@/components/home/Glyphs";

/** The delivery lifecycle as a route: 4 phases, 10 stations, a line that fills. */
function Lifecycle() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  let n = 0;

  return (
    <div ref={ref} className="mt-16">
      <p className="eyebrow mb-8">Owned end-to-end · BRD → production sign-off</p>
      <div className="flex flex-col gap-10 lg:flex-row lg:gap-0">
        {deliveryPhases.map((ph, pi) => (
          <div key={ph.id} className="relative lg:pr-6" style={{ flex: ph.stages.length }}>
            <div className="mb-5 flex items-baseline justify-between gap-3">
              <span className="display-md text-[1.5rem]">
                <span className="mono mr-3 text-accent">0{pi + 1}</span>
                {ph.phase}
              </span>
            </div>
            <p className="ital mb-6 text-[1.05rem] text-mute">{ph.caption}</p>

            <div className="relative">
              {/* track */}
              <div className="absolute left-0 right-0 top-[7px] h-px bg-[var(--hair)] lg:-right-6" />
              <motion.div
                className="absolute left-0 top-[6px] h-[3px] origin-left bg-accent lg:-right-6"
                style={{ right: 0 }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: inView ? 1 : 0 }}
                transition={{ duration: 0.9, delay: pi * 0.55, ease: [0.76, 0, 0.24, 1] }}
              />
              <ol className="relative flex gap-0">
                {ph.stages.map((st) => {
                  const i = n++;
                  return (
                    <li key={st} className="flex flex-1 flex-col items-start gap-3">
                      <motion.span
                        className="block h-[15px] w-[15px] rounded-full border-2 border-accent bg-base"
                        initial={{ scale: 0.4, backgroundColor: "rgba(0,0,0,0)" }}
                        animate={inView ? { scale: 1, backgroundColor: "var(--accent)" } : {}}
                        transition={{ delay: 0.2 + i * 0.16, type: "spring", stiffness: 300, damping: 16 }}
                      />
                      <span className="mono max-w-[8.5rem] !normal-case !tracking-normal text-mute">{st}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Production() {
  return (
    <section id="production" data-theme="forest" className="sheet overflow-hidden">
      <GlyphStyles />
      <div className="wrap">
        <Fade><span className="eyebrow"><b>04</b> Production fintech</span></Fade>
        <h2 className="display mt-6 max-w-[15ch] text-[clamp(3rem,8.6vw,8.8rem)]">
          <Split text={"Building production *fintech* systems."} stagger={0.06} scribble />
        </h2>
        <Fade delay={0.15} className="mt-8 max-w-2xl">
          <p className="lede">{spense.intro}</p>
        </Fade>

        <Lifecycle />

        <div className="mt-14 flex flex-wrap items-center gap-3">
          <span className="eyebrow mr-2">Working directly with</span>
          {spense.stakeholders.map((s) => (
            <span key={s} className="chip !text-fg">{s}</span>
          ))}
        </div>

        <div className="hair mb-16 mt-20" />

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h3 className="display-md max-w-[16ch] text-[clamp(2.2rem,5vw,4.6rem)]">
            <Split text={"Eight systems, *live* in production."} stagger={0.05} />
          </h3>
          <Fade className="max-w-sm"><p className="lede !text-[1.05rem]">Open any one for the full case study — architecture, numbers, and the decisions behind them.</p></Fade>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {spenseSystems.map((sys, i) => {
            const detail = getSystemDetail(sys.target);
            const Glyph = GLYPHS[sys.target];
            if (!detail) return null;
            return (
              <Fade as="li" key={sys.target} delay={(i % 4) * 0.07} y={34}>
                <Link
                  href={`/systems/${sys.target}`}
                  className="sys-tile group relative flex h-full min-h-[27rem] flex-col overflow-hidden rounded-[1.6rem] bg-[var(--soft)] p-6"
                >
                  <span className="flex items-center justify-between">
                    <span className="mono text-accent transition-colors duration-500 group-hover:text-[var(--accent-ink)]">{sys.index}</span>
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-hair transition-all duration-500 group-hover:rotate-45 group-hover:border-[var(--accent-ink)]">
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M4 12 12 4M5.5 4H12v6.5" />
                      </svg>
                    </span>
                  </span>

                  <span className="mt-6 block h-28 text-fg transition-transform duration-700 group-hover:scale-[1.06]">
                    {Glyph && <Glyph />}
                  </span>

                  <span className="display-md mt-8 block text-[1.55rem] leading-[1.02]">{detail.title}</span>
                  <span className="mt-3 block text-[0.92rem] leading-snug text-mute transition-colors duration-500 group-hover:text-[var(--accent-ink)]">
                    {detail.blurb}
                  </span>
                  <span className="mono mt-auto pt-6 text-faint transition-colors duration-500 group-hover:text-[var(--accent-ink)]">
                    {sys.theme}
                  </span>
                </Link>
              </Fade>
            );
          })}
        </ul>
      </div>

      <style>{`
        .sys-tile { --g: var(--accent); transition: background-color .6s var(--ease-expo), color .5s; }
        .sys-tile:hover { background-color: var(--accent); color: var(--accent-ink); --g: var(--color-ember); }
        .sys-tile:hover [class*="text-fg"] { color: var(--accent-ink); }
        .sys-tile:hover [class*="text-mute"] { color: var(--accent-ink); }
      `}</style>
    </section>
  );
}
