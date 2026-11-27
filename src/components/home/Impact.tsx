"use client";

import { productionImpact } from "@/data/metrics";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { Marquee } from "@/components/ui2/Marquee";
import { Odometer } from "@/components/ui2/Odometer";

/** Six numbers, no paragraphs — the synthesis after the Spense chapter. */
export function Impact() {
  return (
    <section id="impact" data-theme="ember" className="sheet overflow-hidden">
      <div className="-mt-4 mb-14 select-none" aria-hidden>
        <Marquee speed={55} reverse>
          {Array.from({ length: 4 }, (_, i) => (
            <span key={i} className="display flex items-center gap-10 pr-10 text-[clamp(2.4rem,6vw,5.5rem)]">
              Production impact <span className="text-[var(--accent)]">✺</span> Measured, not claimed <span className="text-[var(--accent)]">✺</span>
            </span>
          ))}
        </Marquee>
      </div>

      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Fade><span className="eyebrow !text-fg/70"><b>05</b> Synthesis</span></Fade>
            <h2 className="display mt-6 text-[clamp(3rem,8vw,8rem)]">
              <Split text={"The *numbers.*"} stagger={0.08} />
            </h2>
          </div>
          <Fade className="max-w-sm"><p className="lede !text-fg/75">Compression figures are logical payload reduction — never claimed as physical database size.</p></Fade>
        </div>

        <dl className="mt-16 grid grid-cols-1 border-t border-hair sm:grid-cols-2 lg:grid-cols-3">
          {productionImpact.map((m, i) => (
            <Fade
              key={m.label}
              delay={(i % 3) * 0.08}
              y={30}
              className="impact-cell group relative overflow-hidden border-b border-hair p-7 sm:p-9 sm:[&:nth-child(odd)]:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0"
            >
              <div className="relative z-10">
                <dd className="display text-[clamp(4.4rem,9.4vw,9.6rem)] leading-[0.95]">
                  <Odometer value={m.value} prefix={m.prefix} suffix={m.suffix} />
                </dd>
                <dt className="mono mt-4 max-w-[16rem] !normal-case !tracking-normal !text-[0.82rem] text-fg/75">
                  {m.label}
                </dt>
              </div>
              <span aria-hidden className="mono absolute right-6 top-6 z-10 text-fg/40">0{i + 1}</span>
              <span aria-hidden className="impact-fill absolute inset-0 origin-bottom bg-ink" />
            </Fade>
          ))}
        </dl>
      </div>

      <style>{`
        .impact-fill { transform: scaleY(0); transition: transform .6s var(--ease-expo); }
        .impact-cell:hover .impact-fill { transform: scaleY(1); }
        .impact-cell { transition: color .4s; }
        .impact-cell:hover { color: var(--color-paper); }
        .impact-cell:hover dt, .impact-cell:hover span { color: color-mix(in oklab, var(--color-paper) 70%, transparent); }
      `}</style>
    </section>
  );
}
