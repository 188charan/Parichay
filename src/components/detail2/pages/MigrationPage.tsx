"use client";

import { migration } from "@/data/caseStudies";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { Sect, Label, PipelineV, Bullets, CountTo } from "../blocks";

/** M2P ↔ Bank ↔ Spense — three-party coordination with live traffic on every edge. */
function Triad() {
  const pts = { a: [200, 54], b: [64, 268], c: [336, 268] } as const;
  const names = [migration.coordination[0], migration.coordination[1], migration.coordination[2]];
  const nodes = [pts.a, pts.b, pts.c];
  const edges: [readonly number[], readonly number[], number][] = [
    [pts.a, pts.b, 3.2],
    [pts.b, pts.c, 3.8],
    [pts.c, pts.a, 3.5],
  ];
  return (
    <svg viewBox="0 0 400 330" className="mx-auto w-full max-w-[34rem]" role="img" aria-label="M2P, Bank and Spense coordinating">
      {edges.map(([p, q, d], i) => {
        const path = `M${p[0]} ${p[1]} L${q[0]} ${q[1]}`;
        const rev = `M${q[0]} ${q[1]} L${p[0]} ${p[1]}`;
        return (
          <g key={i}>
            <path d={path} stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="4 6" />
            <circle r="4.5" fill="var(--color-ember)">
              <animateMotion dur={`${d}s`} repeatCount="indefinite" path={path} />
            </circle>
            <circle r="3.5" fill="var(--color-ink)">
              <animateMotion dur={`${d + 0.8}s`} repeatCount="indefinite" path={rev} begin="0.6s" />
            </circle>
          </g>
        );
      })}
      {nodes.map((p, i) => (
        <g key={i}>
          <circle cx={p[0]} cy={p[1]} r="42" fill="var(--color-ink)" />
          <circle cx={p[0]} cy={p[1]} r="42" fill="none" stroke="var(--color-ember)" strokeWidth="2" style={{ transformOrigin: `${p[0]}px ${p[1]}px`, animation: `ping-ring 2.6s ease-out ${i * 0.8}s infinite` }} />
          <text x={p[0]} y={p[1] + 5} textAnchor="middle" fill="var(--color-paper)" fontFamily="var(--font-display)" fontWeight="700" fontSize="17" style={{ fontVariationSettings: '"wdth" 90' }}>
            {names[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function MigrationPage() {
  return (
    <>
      <Sect theme="paper">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <Label n="01">The problem</Label>
            <p className="display-md mt-8 text-[clamp(1.6rem,3.2vw,2.8rem)] !leading-[1.08]">
              <Split text="Approximately *10,000 live VISA cardholders* needed to move to RuPay — with no prior tooling, and every user's experience and FD details intact." stagger={0.025} />
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 self-end">
            {migration.results.map((r) => (
              <Fade key={r.label} className="rounded-[1.5rem] bg-soft p-6 sm:p-8">
                <p className="display text-[clamp(2.2rem,4.6vw,4.2rem)]">
                  {r.value === "~10,000" ? <CountTo value={10000} prefix="~" separator /> : r.value}
                </p>
                <p className="mono mt-3 text-mute">{r.label}</p>
              </Fade>
            ))}
            <Fade delay={0.1} className="col-span-2 text-mute">
              <p className="lede">{migration.problem}</p>
            </Fade>
          </div>
        </div>
        <div className="mt-20">
          <Label n="02">Engineering context</Label>
          <Bullets items={migration.technical} className="mt-6 max-w-4xl" />
        </div>
      </Sect>

      <Sect theme="forest">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Label n="03">Fault-tolerant migration pipeline</Label>
            <h2 className="display mt-6 text-[clamp(2.4rem,5.4vw,5rem)]">
              <Split text={"Nine steps.\nOne *cron* pipeline."} />
            </h2>
            <p className="lede mt-6 max-w-sm">Each user flows through the same fault-tolerant sequence — consent first, validation last.</p>
          </div>
          <PipelineV steps={[...migration.workflow]} />
        </div>
      </Sect>

      <Sect theme="sand">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Label n="04">Cross-team coordination</Label>
            <h2 className="display mt-6 text-[clamp(2.4rem,5.2vw,4.8rem)]">
              <Split text={"Three parties.\nOne *migration.*"} />
            </h2>
            <Fade delay={0.15} className="mt-8 flex flex-wrap gap-3">
              {migration.coordination.map((c, i) => (
                <span key={c} className="flex items-center gap-3">
                  <span className="display-md rounded-full bg-[var(--color-ink)] px-5 py-2 text-xl text-paper">{c}</span>
                  {i < migration.coordination.length - 1 && <span className="text-2xl text-accent">⇄</span>}
                </span>
              ))}
            </Fade>
          </div>
          <Triad />
        </div>
        <Fade className="mt-20 border-t border-hair pt-10">
          <Label>Outcome</Label>
          <p className="ital mt-5 max-w-4xl text-[clamp(1.8rem,3.8vw,3.4rem)] leading-[1.08]">{migration.outcome}</p>
        </Fade>
      </Sect>
    </>
  );
}
