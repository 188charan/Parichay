"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { annamrutha } from "@/data/projects";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { Sect, Label, Chip, PipelineV } from "../blocks";

const PTS = [
  [60, 170],
  [280, 70],
  [500, 170],
  [720, 70],
  [940, 170],
];
const D = "M60 170 C 170 170,170 70,280 70 S 390 170,500 170 S 610 70,720 70 S 830 170,940 170";

function Winding() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 45%"] });
  const len = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <div ref={ref} className="relative mt-6 hidden md:block">
      <svg viewBox="0 0 1000 240" className="w-full" role="img" aria-label="Donor to delivery journey">
        <path d={D} fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
        <motion.path d={D} fill="none" stroke="var(--color-ember)" strokeWidth="5" strokeLinecap="round" style={{ pathLength: len }} />
        <circle r="9" fill="var(--color-ink)">
          <animateMotion dur="7s" repeatCount="indefinite" path={D} />
        </circle>
        {PTS.map((p, i) => (
          <g key={i}>
            <circle cx={p[0]} cy={p[1]} r="20" fill="var(--bg)" stroke="var(--color-ink)" strokeWidth="3" />
            <text x={p[0]} y={p[1] + 5} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="14" fontWeight="700" fill="var(--color-ink)">{i + 1}</text>
          </g>
        ))}
      </svg>
      {annamrutha.journey.map((j, i) => (
        <motion.p
          key={j}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
          className="display-md absolute -translate-x-1/2 text-center text-[clamp(1rem,1.9vw,1.6rem)]"
          style={{ left: `${PTS[i][0] / 10}%`, top: PTS[i][1] > 100 ? `${(PTS[i][1] / 240) * 100 + 14}%` : `${(PTS[i][1] / 240) * 100 - 26}%` }}
        >
          {j}
        </motion.p>
      ))}
    </div>
  );
}

export function AnnamruthaPage() {
  return (
    <>
      <Sect theme="sand">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Label n="01">{annamrutha.project}</Label>
          <p className="display-md text-[clamp(1.6rem,3vw,2.6rem)] !leading-[1.1]">
            <Split text={annamrutha.summary} stagger={0.03} />
          </p>
        </div>
        <div className="mt-20">
          <Label>The journey</Label>
          <Winding />
          <div className="mt-8 md:hidden">
            <PipelineV steps={annamrutha.journey.map((j, i) => ({ label: j, emphasis: i === 0 ? "start" : i === annamrutha.journey.length - 1 ? "success" : undefined }))} />
          </div>
        </div>
      </Sect>

      <Sect theme="sun">
        <div className="grid gap-14 sm:grid-cols-2">
          <div>
            <Label n="02">Features</Label>
            <ul className="mt-6">
              {annamrutha.features.map((f, i) => (
                <Fade key={f} as="li" delay={i * 0.08} className="group flex items-baseline gap-4 border-t border-hair py-5 last:border-b">
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display-md text-[clamp(1.6rem,3vw,2.6rem)] transition-transform duration-500 group-hover:translate-x-3">{f}</span>
                </Fade>
              ))}
            </ul>
          </div>
          <div>
            <Label n="03">Stack</Label>
            <Fade className="mt-6 flex flex-wrap gap-2">
              {annamrutha.stack.map((t) => (
                <Chip key={t} className="!text-[var(--color-ink)] !text-[0.8rem] !px-4 !py-2.5 !shadow-[inset_0_0_0_1.5px_rgba(18,26,18,.6)]">{t}</Chip>
              ))}
            </Fade>
          </div>
        </div>
      </Sect>
    </>
  );
}
