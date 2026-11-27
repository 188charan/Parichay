"use client";

import { aiSystem, agents, guardrails, guardrailsTagline, aiArchitecture } from "@/data/aiSystem";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { Sect, Label, ChainPulse } from "../blocks";

/** PDF/GPT-4 Vision fans out to parallel agents that converge on the validator. */
function AgentFan() {
  const src = [70, 150];
  const mid = [
    { x: 300, y: 40, a: agents[0] },
    { x: 300, y: 150, a: agents[1] },
    { x: 300, y: 260, a: agents[2] },
  ];
  const val = [560, 150];
  return (
    <svg viewBox="0 0 640 300" className="mx-auto w-full max-w-3xl" role="img" aria-label="Three agents run in parallel, then converge on a validator agent">
      {mid.map((m, i) => {
        const d1 = `M${src[0] + 44} ${src[1]} C 160 ${src[1]}, 190 ${m.y}, ${m.x - 74} ${m.y}`;
        const d2 = `M${m.x + 74} ${m.y} C 440 ${m.y}, 470 ${val[1]}, ${val[0] - 54} ${val[1]}`;
        return (
          <g key={i}>
            {[d1, d2].map((d, k) => (
              <g key={k}>
                <path d={d} fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="3 5" />
                <circle r="4.5" fill="var(--color-sun)">
                  <animateMotion dur="2.4s" begin={`${i * 0.35 + k * 1.1}s`} repeatCount="indefinite" path={d} />
                </circle>
              </g>
            ))}
            <rect x={m.x - 74} y={m.y - 22} width="148" height="44" rx="22" fill="var(--soft)" stroke="currentColor" strokeOpacity="0.35" />
            <text x={m.x} y={m.y - 2} textAnchor="middle" fill="currentColor" fontSize="9.5" fontFamily="var(--font-mono)" letterSpacing="1">{m.a.name}</text>
            <text x={m.x} y={m.y + 11} textAnchor="middle" fill="currentColor" fillOpacity="0.55" fontSize="7.5" fontFamily="var(--font-mono)">parallel</text>
          </g>
        );
      })}
      <circle cx={src[0]} cy={src[1]} r="44" fill="var(--color-sun)" />
      <text x={src[0]} y={src[1] - 2} textAnchor="middle" fill="var(--color-ink)" fontSize="10" fontFamily="var(--font-mono)" letterSpacing="1">GPT-4</text>
      <text x={src[0]} y={src[1] + 11} textAnchor="middle" fill="var(--color-ink)" fontSize="10" fontFamily="var(--font-mono)" letterSpacing="1">VISION</text>
      <rect x={val[0] - 54} y={val[1] - 30} width="108" height="60" rx="30" fill="var(--color-moss)" />
      <text x={val[0]} y={val[1] - 2} textAnchor="middle" fill="var(--color-ink)" fontSize="10" fontFamily="var(--font-mono)" letterSpacing="1">VALIDATOR</text>
      <text x={val[0]} y={val[1] + 11} textAnchor="middle" fill="var(--color-ink)" fontSize="10" fontFamily="var(--font-mono)" letterSpacing="1">AGENT</text>
    </svg>
  );
}

function ArchNode({ children, tone }: { children: React.ReactNode; tone?: "agent" | "end" | "start" }) {
  return (
    <div
      className={`rounded-2xl px-5 py-3.5 text-center text-[0.95rem] font-semibold ${
        tone === "agent" ? "bg-[var(--color-moss)] text-[var(--color-ink)]" : tone === "end" ? "bg-accent" : tone === "start" ? "bg-sun text-[var(--color-ink)]" : "bg-soft ring-1 ring-[var(--hair)]"
      }`}
    >
      {children}
    </div>
  );
}

function Connector() {
  return (
    <span aria-hidden className="relative mx-auto block h-7 w-px bg-hair">
      <i className="absolute -left-[3px] h-[7px] w-[7px] rounded-full bg-accent" style={{ animation: "dot-fall 1.4s linear infinite" }} />
    </span>
  );
}

function Architecture() {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_14rem]">
      <div className="mx-auto flex w-full max-w-md flex-col">
        {aiArchitecture.linear.map((n, i) => (
          <Fade key={n} delay={i * 0.04} y={14}>
            <ArchNode tone={i === 0 ? "start" : undefined}>{n}</ArchNode>
            <Connector />
          </Fade>
        ))}
        <Fade y={14} className="grid grid-cols-3 gap-2">
          {aiArchitecture.agents.map((a) => (
            <ArchNode key={a} tone="agent">
              <span className="text-[0.78rem] leading-tight">{a}</span>
            </ArchNode>
          ))}
        </Fade>
        <Connector />
        {aiArchitecture.postAgents.map((n, i) => (
          <Fade key={n} y={14} delay={0.03}>
            <ArchNode tone={i === aiArchitecture.postAgents.length - 1 ? "end" : undefined}>{n}</ArchNode>
            {i < aiArchitecture.postAgents.length - 1 && <Connector />}
          </Fade>
        ))}
      </div>
      <aside className="flex flex-col gap-3 lg:pt-4">
        <Label>Supporting infrastructure</Label>
        {aiArchitecture.supporting.map((s, i) => (
          <Fade key={s} delay={i * 0.12} className="rounded-2xl border border-dashed border-fg/40 p-5">
            <span className="mono text-accent">0{i + 1}</span>
            <p className="display-md mt-1 text-[1.4rem]">{s}</p>
          </Fade>
        ))}
      </aside>
    </div>
  );
}

export function AiPage() {
  return (
    <>
      <Sect theme="ink">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <Label n="01">The system</Label>
            <p className="display-md mt-6 text-[clamp(1.6rem,3vw,2.6rem)] !leading-[1.1]">
              <Split text={`${aiSystem.problem} *${aiSystem.name}* fixes that.`} stagger={0.03} />
            </p>
          </div>
          <p className="lede self-end !text-fg/80">{aiSystem.summary}</p>
        </div>
        <div className="mt-16">
          <Label>Pipeline</Label>
          <ChainPulse steps={aiSystem.pipeline.map((p, i) => ({ label: p, emphasis: i === 0 ? "start" : i === aiSystem.pipeline.length - 1 ? "success" : undefined }))} interval={950} className="mt-6" />
        </div>
      </Sect>

      <Sect theme="forest">
        <Label n="02">Four-agent architecture — parallel where appropriate</Label>
        <div className="mt-10"><AgentFan /></div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {agents.map((a, i) => (
            <Fade key={a.id} delay={i * 0.08} className={`flex flex-col gap-3 rounded-[1.5rem] p-6 ${a.id === "validator" ? "bg-[var(--color-moss)] text-[var(--color-ink)]" : "bg-soft"}`}>
              <span className="mono opacity-70">Agent 0{i + 1}</span>
              <h3 className="display-md text-[1.35rem]">{a.name}</h3>
              <p className="text-sm leading-snug opacity-80">{a.role}</p>
              <span className="mt-auto flex gap-1" aria-hidden>
                {[0, 1, 2].map((d) => (
                  <i key={d} className="block h-1.5 w-1.5 rounded-full bg-current" style={{ animation: `blink 1.2s steps(1) ${d * 0.25}s infinite` }} />
                ))}
              </span>
            </Fade>
          ))}
        </div>
      </Sect>

      <Sect theme="sun">
        <Label n="03">Engineering guardrails</Label>
        <h2 className="display mt-6 max-w-5xl text-[clamp(2.6rem,7vw,6.6rem)]">
          <Split text={"AI engineering ≠\njust *API calls.*"} />
        </h2>
        <ul className="mt-14">
          {guardrails.map((g, i) => (
            <Fade key={g.title} delay={i * 0.05} as="li" className="group grid grid-cols-[3rem_1fr] items-baseline gap-x-4 gap-y-1 border-t border-hair py-6 transition-colors last:border-b sm:grid-cols-[4rem_minmax(0,0.9fr)_1.1fr]">
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display-md text-[clamp(1.5rem,2.8vw,2.4rem)] transition-transform duration-500 group-hover:translate-x-3">{g.title}</h3>
              <p className="col-start-2 text-[1.02rem] leading-snug opacity-75 sm:col-start-3">{g.detail}</p>
            </Fade>
          ))}
        </ul>
        <p className="sr-only">{guardrailsTagline}</p>
      </Sect>

      <Sect theme="ink">
        <Label n="04">Full system architecture</Label>
        <h2 className="display mt-6 max-w-3xl text-[clamp(2.2rem,5vw,4.6rem)]">
          <Split text={"Top to bottom,\n*end to end.*"} />
        </h2>
        <div className="mt-14"><Architecture /></div>
      </Sect>
    </>
  );
}
