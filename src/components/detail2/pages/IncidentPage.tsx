"use client";

import { motion } from "motion/react";
import { incident } from "@/data/caseStudies";
import { Fade } from "@/components/ui2/Fade";
import { Scramble } from "@/components/ui2/Scramble";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Sect, Label, ChainPulse } from "../blocks";

/** Gauge showing the default alert threshold. */
function Threshold() {
  return (
    <div className="mt-10 max-w-md">
      <div className="mono mb-3 flex justify-between text-mute">
        <span>Live API failure rate</span>
        <span>Default threshold: 10%</span>
      </div>
      <div className="relative h-3 overflow-hidden rounded-full bg-soft">
        <motion.span
          className="absolute inset-y-0 left-0 rounded-full bg-ember"
          initial={{ width: "2%" }}
          whileInView={{ width: ["2%", "6%", "4%", "14%", "5%"] }}
          viewport={{ once: false, margin: "-20% 0px" }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <span className="absolute inset-y-[-4px] w-[2px] bg-fg" style={{ left: "10%" }} />
      </div>
      <p className="mono mt-2 text-faint" style={{ paddingLeft: "calc(10% - 1.4rem)" }}>▲ 10%</p>
    </div>
  );
}

export function IncidentPage() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  return (
    <>
      <Sect theme="ink">
        <p className="lede max-w-2xl">{incident.summary}</p>

        <div className="mt-16 rounded-[1.75rem] bg-[var(--soft)] p-6 sm:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <Label n="T1">{incident.tier1.title}</Label>
            <span className="chip">Detect</span>
          </div>
          <ChainPulse steps={[...incident.tier1.steps]} className="mt-8" />
          <Threshold />
        </div>

        <div className="mt-6 flex justify-center">
          <span aria-hidden className="relative h-14 w-px bg-hair">
            <motion.i
              className="absolute -left-[3px] h-[7px] w-[7px] rounded-full bg-ember"
              animate={{ top: ["0%", "100%"], opacity: [0, 1, 0] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
          </span>
        </div>

        <div className="rounded-[1.75rem] p-6 sm:p-10" style={{ background: "color-mix(in oklab, var(--color-ember) 16%, var(--soft))" }}>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <Label n="T2">{incident.tier2.title}</Label>
            <span className="chip" style={{ color: "var(--color-ember)" }}>Escalate</span>
          </div>
          <ChainPulse steps={[...incident.tier2.steps]} className="mt-8" interval={1300} size="lg" />
        </div>
      </Sect>

      <Sect theme="ember">
        <div ref={ref} className="flex flex-col items-center gap-6 py-6 text-center">
          <Label>Outcome</Label>
          <p className="display text-[clamp(3rem,12.5vw,13rem)] leading-[0.82]">
            <span className="block">MTTD</span>
            <span className="block">
              → <Scramble text="NEAR ZERO" play={inView} duration={1400} />
            </span>
          </p>
          <Fade delay={0.3}>
            <p className="ital max-w-xl text-[clamp(1.3rem,2.2vw,1.9rem)]">Automated detection escalating to critical voice alerts.</p>
          </Fade>
        </div>
      </Sect>
    </>
  );
}
