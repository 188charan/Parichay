"use client";

import { useState } from "react";
import Image from "next/image";
import { treksIntro, treks, treksMore } from "@/data/treks";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { Odometer } from "@/components/ui2/Odometer";
import { cn } from "@/lib/cn";

const POS: Record<string, string> = {
  "kumara-parvatha": "78% 50%",
  netravathi: "60% 50%",
  bandaje: "50% 40%",
  shivagange: "50% 45%",
};

/** Four peaks as an accordion of photographs — hover (or tap) to open one. */
export function Treks() {
  const [open, setOpen] = useState(0);

  return (
    <section id="treks" data-theme="bone" className="sheet overflow-hidden">
      <div className="wrap">
        <Fade><span className="eyebrow"><b>13</b> {treksIntro.eyebrow}</span></Fade>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <h2 className="display text-[clamp(3.4rem,10.5vw,10.5rem)]">
            <Split text={"PEAKS\n*over pixels.*"} stagger={0.09} scribble />
          </h2>
          <div className="flex flex-col gap-6 pb-2">
            <Fade><p className="lede">{treksIntro.supporting}</p></Fade>
            <Fade delay={0.1} className="flex items-end gap-4">
              <span className="display text-[clamp(4.5rem,8vw,7rem)] text-accent"><Odometer value={treksIntro.count} suffix="+" /></span>
              <span className="mono mb-3 text-mute">{treksIntro.countLabel}</span>
            </Fade>
          </div>
        </div>

        <Fade y={50} className="mt-14">
          <div className="flex h-[38rem] flex-col gap-3 md:h-[34rem] md:flex-row lg:h-[40rem]">
            {treks.map((t, i) => {
              const on = open === i;
              return (
                <button
                  key={t.id}
                  type="button"
                  onMouseEnter={() => setOpen(i)}
                  onFocus={() => setOpen(i)}
                  onClick={() => setOpen(i)}
                  aria-expanded={on}
                  data-cursor="view"
                  data-cursor-label={on ? "" : "OPEN"}
                  className="trek relative min-h-0 min-w-0 overflow-hidden rounded-[1.5rem] text-left"
                  style={{ flex: on ? 5 : 1, transition: "flex .8s var(--ease-expo)" }}
                >
                  <Image
                    src={t.image}
                    alt={`${t.name} trek`}
                    fill
                    sizes="(min-width: 768px) 60vw, 100vw"
                    className={cn("object-cover transition-all duration-[1200ms] ease-out", on ? "scale-100" : "scale-[1.18] saturate-50")}
                    style={{ objectPosition: POS[t.id] }}
                  />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/10" />

                  {/* collapsed label */}
                  <span
                    aria-hidden={on}
                    className={cn(
                      "mono absolute left-5 top-5 text-white transition-opacity duration-500 md:[writing-mode:vertical-rl] md:left-1/2 md:top-6 md:-translate-x-1/2",
                      on ? "opacity-0" : "opacity-100",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")} · {t.name}
                  </span>

                  {/* expanded content */}
                  <span
                    className={cn(
                      "absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 text-white transition-all duration-700 sm:p-8",
                      on ? "translate-y-0 opacity-100 delay-200" : "pointer-events-none translate-y-6 opacity-0",
                    )}
                  >
                    {t.tag && (
                      <span className="mono w-fit rounded-full bg-ember px-3 py-1.5 text-white">{t.tag}</span>
                    )}
                    <span className="display-md text-[clamp(2rem,4.4vw,4.4rem)]">{t.name}</span>
                    <span className="max-w-sm text-[1.02rem] text-white/85">{t.note}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Fade>

        <div className="mt-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <p className="ital max-w-2xl text-[clamp(1.5rem,2.8vw,2.4rem)] leading-tight">“{treksIntro.bridge}”</p>
          <p className="mono text-mute">{treksMore}</p>
        </div>
      </div>
    </section>
  );
}
