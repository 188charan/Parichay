"use client";

import { motion } from "motion/react";
import { biDashboard as bi } from "@/data/caseStudies";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { Sect, Label, Chip, Bullets } from "../blocks";

// Relative funnel proportions — conceptual only, no business numbers claimed.
const W = [100, 68, 42];
const BARS = [38, 55, 44, 70, 52, 82, 64, 90, 58, 76, 95, 70];

function Dashboard() {
  return (
    <div className="mock-window" data-theme="bone">
      <div className="flex flex-wrap items-center gap-2 border-b border-hair px-5 py-3.5">
        <span className="mono mr-auto text-faint">analytics · overview</span>
        <span className="mono rounded-md bg-soft px-2.5 py-1 !text-[0.62rem]">Tenant ▾</span>
        <span className="mono rounded-md bg-soft px-2.5 py-1 !text-[0.62rem]">Last 30d ▾</span>
        <span className="mono flex items-center gap-1.5 rounded-md bg-[var(--color-ink)] px-2.5 py-1 !text-[0.62rem] text-paper">
          <span className="h-1.5 w-1.5 rounded-full bg-ember" style={{ animation: "blink 1.2s steps(1) infinite" }} />
          Live
        </span>
      </div>

      <div className="p-5 sm:p-7">
        <p className="eyebrow mb-6">Conversion funnel</p>
        <div className="flex flex-col items-center gap-1.5">
          {bi.funnel.map((stage, i) => (
            <motion.div
              key={stage}
              className="relative flex h-16 items-center justify-center overflow-hidden px-5 text-white"
              style={{
                background: ["var(--color-forest)", "var(--color-forest-2)", "var(--color-ember)"][i],
                clipPath: "polygon(0 0, 100% 0, calc(100% - 14px) 100%, 14px 100%)",
              }}
              initial={{ width: "0%", opacity: 0 }}
              whileInView={{ width: `${W[i]}%`, opacity: 1 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: i * 0.18 }}
            >
              <span className="relative z-10 whitespace-nowrap text-sm font-semibold sm:text-base">{stage}</span>
              <span aria-hidden className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" style={{ animation: `sweep ${2.2 + i * 0.4}s linear ${i * 0.3}s infinite` }} />
            </motion.div>
          ))}
        </div>

        <p className="eyebrow mb-3 mt-8">Trend</p>
        <div className="flex h-24 items-end gap-1.5">
          {BARS.map((h, i) => (
            <motion.span
              key={i}
              className="flex-1 rounded-t-md bg-[var(--color-ink)]"
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 + i * 0.05 }}
              style={{ opacity: i === BARS.length - 1 ? 1 : 0.35 + (i / BARS.length) * 0.5 }}
            />
          ))}
        </div>
        <p className="mono mt-2 text-faint !normal-case !tracking-normal">Illustrative layout — no figures claimed.</p>
      </div>
    </div>
  );
}

export function BiPage() {
  return (
    <>
      <Sect theme="forest">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
          <Fade>
            <Dashboard />
          </Fade>
          <div>
            <div className="flex flex-wrap gap-2">
              {bi.tech.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
            <Label n="01" className="mt-10">Capabilities</Label>
            <Bullets items={bi.features} className="mt-4" />
          </div>
        </div>
      </Sect>

      <Sect theme="sun">
        <Label n="02">Outcome</Label>
        <p className="display mt-6 max-w-5xl text-[clamp(2.2rem,5.4vw,5rem)]">
          <Split text="Eliminated *manual reporting* for bank partners and internal leadership." stagger={0.04} />
        </p>
      </Sect>
    </>
  );
}
