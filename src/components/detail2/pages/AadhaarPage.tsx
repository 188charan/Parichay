"use client";

import { motion } from "motion/react";
import { aadhaar } from "@/data/projects";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { Sect, Label, CountTo, Chip } from "../blocks";

type Modality = typeof aadhaar.face | typeof aadhaar.voice;

function Ring({ pct }: { pct: number }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 120 120" className="h-36 w-36 -rotate-90" aria-hidden>
      <circle cx="60" cy="60" r={r} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="8" />
      <motion.circle
        cx="60"
        cy="60"
        r={r}
        fill="none"
        stroke="var(--color-ember)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        whileInView={{ strokeDashoffset: c * (1 - pct / 100) }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

function Lane({ m, dark }: { m: Modality; dark?: boolean }) {
  const pct = parseInt(m.match, 10);
  return (
    <div data-theme={dark ? "ink" : "bone"} className="relative flex flex-col gap-8 rounded-[1.75rem] p-6 sm:p-10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="display text-[clamp(2.6rem,5vw,4.4rem)]">{m.label}</p>
          <p className="mono mt-2 text-mute">{m.tech}</p>
        </div>
        <div className="relative grid place-items-center">
          <Ring pct={pct} />
          <span className="display absolute text-[2rem] rotate-0">
            <CountTo value={pct} suffix="%" />
          </span>
        </div>
      </div>
      <ol className="flex flex-col">
        {m.flow.map((s, i) => (
          <motion.li
            key={s}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center gap-4 border-t border-hair py-3.5"
          >
            <span className="mono text-accent">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-[1.05rem] font-semibold">{s}</span>
            {i < m.flow.length - 1 && (
              <i aria-hidden className="absolute right-0 top-1/2 h-1.5 w-1.5 rounded-full bg-accent" style={{ animation: `blink 1.4s steps(1) ${i * 0.3}s infinite` }} />
            )}
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

export function AadhaarPage() {
  return (
    <>
      <Sect theme="paper">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Label n="01">{aadhaar.project}</Label>
          <p className="display-md text-[clamp(1.6rem,3vw,2.6rem)] !leading-[1.1]">
            <Split text={aadhaar.summary} stagger={0.03} />
          </p>
        </div>

        <div className="relative mt-16 grid gap-5 lg:grid-cols-2">
          <Lane m={aadhaar.face} />
          <Lane m={aadhaar.voice} dark />
          {/* convergence lines (desktop) */}
          <svg aria-hidden className="pointer-events-none absolute -bottom-12 left-0 hidden h-14 w-full lg:block" viewBox="0 0 100 14" preserveAspectRatio="none" fill="none" stroke="var(--color-ember)" strokeWidth="1.2" vectorEffect="non-scaling-stroke">
            <motion.path d="M25 0 C 25 8, 50 6, 50 14" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.6 }} vectorEffect="non-scaling-stroke" />
            <motion.path d="M75 0 C 75 8, 50 6, 50 14" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.6 }} vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      </Sect>

      <Sect theme="ember">
        <div className="flex flex-col items-center gap-8 py-6 text-center">
          <Label>Combined</Label>
          <p className="display text-[clamp(2.2rem,6.4vw,6.4rem)]">
            <Split text={"FACE + VOICE\n→ *VERIFICATION*"} />
          </p>
          <Fade delay={0.4} y={0}>
            <span className="mono inline-block rounded-md border-2 border-[var(--color-ink)] px-4 py-2 font-bold tracking-widest" style={{ transform: "rotate(-6deg)", animation: "stamp .7s cubic-bezier(.2,1.4,.4,1) .2s both" }}>
              {aadhaar.combined}
            </span>
          </Fade>
          <Fade className="flex flex-wrap justify-center gap-2">
            {aadhaar.stack.map((t) => (
              <Chip key={t} className="!text-[var(--color-ink)] !shadow-[inset_0_0_0_1px_rgba(18,26,18,.5)]">{t}</Chip>
            ))}
          </Fade>
        </div>
      </Sect>
    </>
  );
}
