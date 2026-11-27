"use client";

import { motion } from "motion/react";
import { dbOptimization as db } from "@/data/caseStudies";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { Marquee } from "@/components/ui2/Marquee";
import { Sect, Label, CountTo, PipelineV, Chip } from "../blocks";

const MAX = Math.max(...db.tables.map((t) => t.original));
const EASE = [0.16, 1, 0.3, 1] as const;

/** Original bar fills → then visibly squeezes down to the compressed size. */
function CompressionCard({ t, i }: { t: (typeof db.tables)[number]; i: number }) {
  const o = (t.original / MAX) * 100;
  const c = (t.compressed / MAX) * 100;
  const pct = parseFloat(t.reduction.replace(/[^\d.]/g, ""));
  return (
    <Fade delay={i * 0.12} className="rounded-[1.5rem] bg-[var(--color-ink)] p-6 text-paper sm:p-8">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="display-md text-[1.5rem]">{t.name}</h3>
        <span className="mono !text-[0.62rem] text-[#f4eedf]/60">{"approx" in t && t.approx ? "approx." : "measured"}</span>
      </div>

      <div className="relative mt-8 h-14 w-full rounded-xl bg-[#f4eedf]/10">
        {/* ghost = original size, stays as a reference */}
        <motion.div
          className="absolute inset-y-0 left-0 rounded-xl border border-dashed border-[#f4eedf]/40"
          initial={{ width: 0 }}
          whileInView={{ width: `${o}%` }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.2 + i * 0.12 }}
        />
        {/* live bar: fills to original, then squeezes to compressed */}
        <motion.div
          className="absolute inset-y-0 left-0 overflow-hidden rounded-xl bg-sun"
          initial={{ width: 0 }}
          whileInView={{ width: [`0%`, `${o}%`, `${c}%`] }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 2.4, times: [0, 0.4, 1], ease: EASE, delay: 0.2 + i * 0.12 }}
        >
          <span aria-hidden className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" style={{ animation: "sweep 2.4s ease-in-out 1.6s infinite" }} />
        </motion.div>
      </div>
      <p className="mono mt-3 flex justify-between !text-[0.62rem] text-[#f4eedf]/70">
        <span>original · {t.original} KB</span>
        <span className="text-sun">compressed · {t.compressed} KB</span>
      </p>

      <div className="mt-6 flex items-end justify-between">
        <p className="mono text-[#f4eedf]/60">saved</p>
        <p className="display text-[clamp(2.4rem,4.4vw,3.6rem)] text-sun">
          {"approx" in t && t.approx ? "~" : ""}
          <CountTo value={pct} decimals={(t.reduction.split(".")[1] ?? "").replace(/\D/g, "").length} suffix="%" duration={2.4} />
        </p>
      </div>
    </Fade>
  );
}

type Col = { name: string; original: number; compressed: number; reduction: string; negative?: boolean; prominent?: boolean };

function ColumnTable({ title, note, overhead, cols }: { title: string; note?: string; overhead?: string; cols: readonly Col[] }) {
  const max = Math.max(...cols.map((c) => c.original));
  return (
    <div className="rounded-[1.5rem] bg-soft p-6 sm:p-8">
      <h3 className="display-md text-[clamp(1.4rem,2.4vw,2rem)]">{title}</h3>
      {note && <p className="mt-2 text-mute">{note}</p>}
      <div className="mt-8 flex flex-col gap-5">
        {cols.map((c, i) => (
          <div key={c.name} className={c.prominent ? "relative rounded-2xl p-4 ring-2 ring-[var(--color-ember)]" : "p-4"}>
            {c.prominent && <span className="mono absolute -top-3 left-4 rounded-full bg-ember px-2.5 py-0.5 !text-[0.58rem] text-white">drove the saving</span>}
            <div className="flex items-baseline justify-between gap-3">
              <span className="mono text-fg">{c.name}</span>
              <span
                className={c.negative ? "mono rounded-full bg-sun px-2.5 py-0.5 font-bold text-[var(--color-ink)]" : "display-md text-xl"}
                title={c.negative ? "Compression overhead outweighed the savings" : undefined}
              >
                {c.reduction.startsWith("-") ? "−" + c.reduction.slice(1) : c.reduction}
              </span>
            </div>
            <div className="relative mt-3 h-3 rounded-full bg-[var(--hair)]">
              <motion.span
                className="absolute inset-y-0 left-0 rounded-full border border-fg/40"
                initial={{ width: 0 }}
                whileInView={{ width: `${(c.original / max) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.1 }}
              />
              <motion.span
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ background: c.negative ? "var(--color-sun)" : "var(--color-ember)" }}
                initial={{ width: 0 }}
                whileInView={{ width: `${(c.compressed / max) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: EASE, delay: 0.5 + i * 0.1 }}
              />
            </div>
            <p className="mono mt-2 text-faint !text-[0.62rem]">
              {c.original} KB → {c.compressed} KB
            </p>
          </div>
        ))}
      </div>
      {overhead && (
        <p className="mt-6 rounded-xl border border-dashed border-hair p-4 text-sm leading-relaxed text-mute">
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-sun align-middle" />
          {overhead}
        </p>
      )}
    </div>
  );
}

export function DbOptimizationPage() {
  return (
    <>
      <Sect theme="paper">
        <p className="ital max-w-3xl text-[clamp(1.6rem,3.2vw,2.8rem)] leading-[1.1]">{db.subtitle}</p>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <Fade className="rounded-[1.5rem] bg-sun p-8">
            <p className="display text-[clamp(4rem,10vw,8.5rem)]">
              <CountTo value={45} prefix="~" suffix="%" />
            </p>
            <p className="mono mt-2">{db.summary.avgLabel}</p>
          </Fade>
          <Fade delay={0.1} className="rounded-[1.5rem] bg-[var(--color-ink)] p-8 text-paper">
            <p className="display text-[clamp(4rem,10vw,8.5rem)]">
              <CountTo value={1.8} decimals={1} prefix="~" suffix="×" />
            </p>
            <p className="mono mt-2 text-[#f4eedf]/70">{db.summary.ratioLabel}</p>
          </Fade>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <Label n="01">The problem</Label>
          </div>
          <p className="lede !text-fg/85">{db.problem}</p>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-y-8 border-t border-hair pt-8 md:grid-cols-5">
          {db.scale.map((s) => (
            <Fade key={s.label}>
              <dt className="display-md text-[clamp(1.8rem,3vw,2.6rem)]">{s.value}</dt>
              <dd className="mono mt-1.5 max-w-[10rem] !normal-case !tracking-normal text-mute">{s.label}</dd>
            </Fade>
          ))}
        </dl>
      </Sect>

      <Sect theme="sand">
        <Label n="02">Logical payload compression per category</Label>
        <h2 className="display mt-6 max-w-3xl text-[clamp(2.4rem,5.4vw,5rem)]">
          <Split text={"Watch the payload\n*squeeze.*"} />
        </h2>
        <div className="mt-6 flex flex-wrap gap-5 text-sm">
          <span className="flex items-center gap-2"><i className="inline-block h-3 w-6 rounded-sm border border-dashed border-fg/50" /> original</span>
          <span className="flex items-center gap-2"><i className="inline-block h-3 w-6 rounded-sm bg-sun" /> compressed</span>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {db.tables.map((t, i) => (
            <CompressionCard key={t.id} t={t} i={i} />
          ))}
        </div>
      </Sect>

      <Sect theme="bone">
        <Label n="03">Where did the savings come from?</Label>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <ColumnTable title={db.categoryOneColumns.title} note={db.categoryOneColumns.note} overhead={db.categoryOneColumns.overheadNote} cols={db.categoryOneColumns.columns as readonly Col[]} />
          <ColumnTable title={db.categoryTwoColumns.title} cols={db.categoryTwoColumns.columns as readonly Col[]} />
        </div>
      </Sect>

      <Sect theme="forest">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Label n="04">Optimization process</Label>
            <h2 className="display mt-6 text-[clamp(2.4rem,5vw,4.6rem)]">
              <Split text={"Measure first.\n*Then* roll out."} />
            </h2>
            <div className="mt-10">
              <Label>Storage strategy</Label>
              <div className="mt-5 flex flex-col gap-2">
                {db.strategy.map((s, i) => (
                  <Fade key={s} delay={i * 0.12} className="flex flex-col gap-2">
                    <span className={i === 1 ? "rounded-xl bg-sun px-4 py-3 text-center font-semibold text-[var(--color-ink)]" : "rounded-xl border border-hair px-4 py-3 text-center font-semibold"}>{s}</span>
                    {i < db.strategy.length - 1 && <span className="text-center text-accent">↓</span>}
                  </Fade>
                ))}
              </div>
            </div>
          </div>
          <PipelineV steps={[...db.flow]} />
        </div>
      </Sect>

      <Sect theme="ink">
        <Label n="05">Engineering insight</Label>
        <h2 className="display mt-6 max-w-4xl text-[clamp(2.4rem,6vw,5.6rem)]">
          <Split text="The important part wasn’t just *compression.*" />
        </h2>
        <p className="lede mt-8">It was understanding:</p>
        <Marquee speed={40} className="mt-6">
          {db.insight.map((t) => (
            <span key={t} className="display-md mr-10 flex items-center gap-10 text-[clamp(1.6rem,3vw,2.6rem)]">
              {t}
              <span className="text-accent">✺</span>
            </span>
          ))}
        </Marquee>
        <Fade className="mt-14 max-w-3xl">
          <p className="ital text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.12]">{db.insightStatement}</p>
        </Fade>
        <p className="mono mt-16 max-w-3xl !normal-case !tracking-normal text-faint">
          <Chip className="mr-2 align-middle">Accuracy note</Chip>
          {db.disclaimer}
        </p>
      </Sect>
    </>
  );
}
