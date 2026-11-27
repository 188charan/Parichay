"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { partner } from "@/data/caseStudies";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { Odometer } from "@/components/ui2/Odometer";
import { Sect, Label, ChainPulse, Chip, nodeClass } from "../blocks";
import type { FlowStep } from "@/data/caseStudies";

function Column({ steps, old }: { steps: readonly FlowStep[]; old?: boolean }) {
  return (
    <div className={old ? "opacity-60" : ""}>
      <ol className="flex flex-col items-center">
        {steps.map((s, i) => (
          <motion.li
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * (old ? 0.25 : 0.12), duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex w-full max-w-xs flex-col items-center"
          >
            <span className={`relative w-full rounded-2xl px-5 py-4 text-center font-semibold ${old ? "border border-dashed border-fg/40" : nodeClass(s.emphasis)}`}>
              {s.label}
              {old && i === 1 && <span className="mono absolute -right-2 -top-3 rounded-full bg-sun px-2 py-0.5 text-[var(--color-ink)] !text-[0.55rem]">waiting…</span>}
            </span>
            {i < steps.length - 1 && (
              <span aria-hidden className="relative h-9 w-px bg-hair">
                {old ? (
                  <i className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-fg/50" style={{ animation: `dot-fall ${3 + i}s ease-in infinite` }} />
                ) : (
                  <i className="absolute -left-[3px] h-[7px] w-[7px] rounded-full bg-accent" style={{ animation: `dot-fall 1.1s linear ${i * 0.25}s infinite` }} />
                )}
              </span>
            )}
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

const TENANTS = ["Partner A", "Partner B", "Partner C"];

function ConfigHub() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const hub = [60, 100];
  const ends = [
    [320, 28],
    [320, 100],
    [320, 172],
  ];
  return (
    <svg ref={ref} viewBox="0 0 400 200" className="mx-auto w-full max-w-2xl" role="img" aria-label="One configuration engine distributing journeys to multiple partners">
      {ends.map((e, i) => {
        const d = `M${hub[0]} ${hub[1]} C 170 ${hub[1]}, 220 ${e[1]}, ${e[0]} ${e[1]}`;
        return (
          <g key={i}>
            <path d={d} fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="3 5" />
            {inView && (
              <circle r="4.5" fill="var(--color-ember)">
                <animateMotion dur="2.2s" begin={`${i * 0.5}s`} repeatCount="indefinite" path={d} />
              </circle>
            )}
            <rect x={e[0]} y={e[1] - 17} width="74" height="34" rx="17" fill="var(--color-ink)" />
            <text x={e[0] + 37} y={e[1] + 4} textAnchor="middle" fill="var(--color-paper)" fontSize="10.5" fontFamily="var(--font-mono)">{TENANTS[i]}</text>
          </g>
        );
      })}
      <circle cx={hub[0]} cy={hub[1]} r="42" fill="var(--color-ember)" />
      <circle cx={hub[0]} cy={hub[1]} r="42" fill="none" stroke="var(--color-ember)" strokeWidth="2" style={{ transformOrigin: `${hub[0]}px ${hub[1]}px`, animation: "ping-ring 2.4s ease-out infinite" }} />
      <text x={hub[0]} y={hub[1] - 2} textAnchor="middle" fill="#fff" fontSize="10" fontFamily="var(--font-mono)" letterSpacing="1">CONFIG</text>
      <text x={hub[0]} y={hub[1] + 11} textAnchor="middle" fill="#fff" fontSize="10" fontFamily="var(--font-mono)" letterSpacing="1">ENGINE</text>
    </svg>
  );
}

export function PartnerPage() {
  return (
    <>
      <Sect theme="bone">
        <p className="lede max-w-3xl !text-fg/85">{partner.problem}</p>
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[1.75rem] bg-soft p-6 sm:p-10">
            <Label className="mb-8">Before — hardcoded</Label>
            <Column steps={partner.oldFlow} old />
          </div>
          <div className="rounded-[1.75rem] bg-[var(--color-forest)] p-6 text-paper sm:p-10" data-theme="forest">
            <Label className="mb-8">After — configuration-driven</Label>
            <Column steps={partner.newFlow} />
          </div>
        </div>
      </Sect>

      <Sect theme="paper">
        <Label n="02">One configuration engine, many tenant journeys</Label>
        <div className="mt-10"><ConfigHub /></div>
      </Sect>

      <Sect theme="ember">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <Label>Result</Label>
            <h2 className="display mt-5 text-[clamp(2.2rem,5vw,4.6rem)]">
              <Split text={partner.result} />
            </h2>
          </div>
          <p className="display text-[clamp(6rem,16vw,14rem)] leading-[0.8]">
            <Odometer value={40} suffix="%" />
          </p>
        </div>
        <Fade className="mt-12 flex flex-wrap gap-2">
          {partner.highlights.map((h) => (
            <Chip key={h} className="!text-[var(--color-ink)] !shadow-[inset_0_0_0_1px_rgba(18,26,18,.5)]">{h}</Chip>
          ))}
        </Fade>
      </Sect>

      <Sect theme="ink" flush>
        <Label n="03">The new launch path</Label>
        <ChainPulse steps={[...partner.newFlow]} size="lg" className="mt-8" interval={900} />
      </Sect>
    </>
  );
}
