"use client";

import { motion } from "motion/react";
import { performance as perf } from "@/data/caseStudies";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { Sect, Label, ChainPulse, CountTo } from "../blocks";

function Track({ label, seconds, tone }: { label: string; seconds: number; tone: "ink" | "ember" }) {
  const bg = tone === "ember" ? "var(--color-ember)" : "var(--color-ink)";
  return (
    <div>
      <div className="mono mb-3 flex justify-between">
        <span style={{ color: bg }}>{label}</span>
        <span className="text-faint">req → res</span>
      </div>
      <div className="relative h-16 overflow-hidden rounded-full bg-soft">
        <span aria-hidden className="absolute inset-x-6 top-1/2 h-px bg-hair" />
        <span className="mono absolute left-5 top-1/2 -translate-y-1/2 text-faint !text-[0.6rem]">req</span>
        <span className="mono absolute right-5 top-1/2 -translate-y-1/2 text-faint !text-[0.6rem]">res</span>
        <motion.span
          className="absolute top-1/2 h-8 w-8 -translate-y-1/2 rounded-full"
          style={{ background: bg, boxShadow: `0 0 0 6px color-mix(in oklab, ${bg} 18%, transparent)` }}
          initial={{ left: "2%" }}
          animate={{ left: ["2%", "93%"] }}
          transition={{ duration: seconds, repeat: Infinity, ease: [0.5, 0, 0.5, 1], repeatDelay: 0.2 }}
        />
      </div>
    </div>
  );
}

function Bar({ label, value, tone, delay }: { label: string; value: number; tone: "ink" | "ember"; delay: number }) {
  return (
    <div className="flex items-center gap-5">
      <span className="mono w-14 shrink-0">{label}</span>
      <div className="h-14 flex-1 rounded-xl bg-soft">
        <motion.div
          className="flex h-full items-center justify-end rounded-xl pr-4"
          style={{ background: tone === "ember" ? "var(--color-ember)" : "var(--color-ink)" }}
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay }}
        >
          <span className="mono !text-[0.6rem] text-white">{value === 100 ? "baseline" : `${value}%`}</span>
        </motion.div>
      </div>
    </div>
  );
}

export function PerformancePage() {
  return (
    <>
      <Sect theme="paper">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <Label n="01">Latency, before &amp; after</Label>
            <h2 className="display mt-6 text-[clamp(2.4rem,5.4vw,5rem)]">
              <Split text={"Same request.\n*Faster* response."} />
            </h2>
          </div>
          <p className="display text-[clamp(5rem,13vw,11rem)] text-accent">
            −<CountTo value={30} suffix="%" />
          </p>
        </div>

        <div className="mt-14 flex flex-col gap-8">
          <Track label="Before" seconds={2.8} tone="ink" />
          <Track label="After" seconds={1.1} tone="ember" />
        </div>
        <p className="mono mt-4 text-faint !normal-case !tracking-normal">Signal speed is illustrative of the relative improvement.</p>
      </Sect>

      <Sect theme="sand">
        <Label n="02">Relative comparison</Label>
        <div className="mt-10 flex max-w-4xl flex-col gap-5">
          <Bar label="Before" value={perf.before} tone="ink" delay={0.1} />
          <Bar label="After" value={perf.after} tone="ember" delay={0.45} />
        </div>
        <Fade className="mt-8 max-w-2xl">
          <p className="mono !normal-case !tracking-normal text-mute">{perf.note}</p>
        </Fade>
      </Sect>

      <Sect theme="ink">
        <Label n="03">Optimization path</Label>
        <ChainPulse steps={[...perf.steps]} size="lg" className="mt-10" interval={1000} />
      </Sect>
    </>
  );
}
