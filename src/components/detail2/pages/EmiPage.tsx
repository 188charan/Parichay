"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { emi } from "@/data/caseStudies";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { Sect, Label } from "../blocks";

const PATH = [0, 1, 2, 3, 2, 1]; // request out, response back

function FourParty() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const id = window.setInterval(() => {
      i = (i + 1) % PATH.length;
      setStep(i);
    }, 900);
    return () => window.clearInterval(id);
  }, [inView]);
  const active = PATH[step];
  const returning = step > 3;

  return (
    <div ref={ref} className="relative grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-0">
      <span aria-hidden className="absolute left-[12.5%] right-[12.5%] top-[3.1rem] hidden h-px bg-[var(--color-ink)]/30 md:block" />
      <motion.span
        aria-hidden
        className="absolute top-[calc(3.1rem-9px)] hidden h-[19px] w-[19px] rounded-full bg-ember shadow-[0_0_0_6px_rgba(239,74,30,0.25)] md:block"
        animate={{ left: `calc(${12.5 + active * 25}% - 9.5px)` }}
        transition={{ type: "spring", stiffness: 140, damping: 18 }}
      />
      {emi.chain.map((p, i) => (
        <div key={p} className="relative flex flex-col items-center gap-3">
          <motion.div
            animate={{ scale: active === i ? 1.12 : 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 16 }}
            className={`relative z-10 grid h-[6.2rem] w-[6.2rem] shrink-0 place-items-center rounded-full text-center transition-colors duration-300 ${active === i ? "bg-[var(--color-ink)] text-paper" : "bg-[var(--color-paper)]/70"}`}
          >
            <span className="display-md text-[1.4rem]">{p}</span>
            {active === i && <span aria-hidden className="absolute inset-0 rounded-full border-2 border-[var(--color-ink)]" style={{ animation: "ping-ring 1.2s ease-out infinite" }} />}
          </motion.div>
          <span className="mono text-mute">{String(i + 1).padStart(2, "0")}</span>
        </div>
      ))}
      <p className="mono col-span-full mt-2 text-center md:mt-8">{returning ? "← response" : "request →"}</p>
    </div>
  );
}

export function EmiPage() {
  return (
    <>
      <Sect theme="paper">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Label n="01">The module</Label>
            <p className="display-md mt-6 text-[clamp(1.8rem,3.4vw,3rem)] !leading-[1.08]">
              <Split text={emi.problem} />
            </p>
          </div>
          <div className="grid gap-4">
            {emi.notes.map((n, i) => (
              <Fade key={n} delay={i * 0.1} className="flex gap-5 rounded-[1.5rem] bg-soft p-6">
                <span className="display text-[2.4rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <p className="self-center text-[1.05rem] leading-snug">{n}</p>
              </Fade>
            ))}
          </div>
        </div>
      </Sect>

      <Sect theme="sun">
        <Label n="02">Transaction flow</Label>
        <h2 className="display mt-6 max-w-3xl text-[clamp(2.4rem,5.4vw,5rem)]">
          <Split text={"User ↔ Partner ↔\nM2P ↔ *Bank*"} />
        </h2>
        <div className="mt-14">
          <FourParty />
        </div>
      </Sect>
    </>
  );
}
