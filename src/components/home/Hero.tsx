"use client";

import { profile, contact } from "@/data/profile";
import { metrics } from "@/data/metrics";
import { useIntroReady } from "@/lib/intro";
import { scrollToId } from "@/lib/lenisInstance";
import { ContourField } from "@/components/hero/ContourField";
import { IdCard } from "@/components/hero/IdCard";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { Btn } from "@/components/ui2/Btn";
import { Odometer } from "@/components/ui2/Odometer";

const RESUME = contact.links.find((l) => l.key === "resume")?.href ?? "#";

/** Rotating circular badge: "FINTECH × AI × SYSTEMS". */
function Badge() {
  const text = "FINTECH × AI × SYSTEMS • FINTECH × AI × SYSTEMS • ";
  return (
    <div className="relative h-28 w-28 sm:h-32 sm:w-32" aria-hidden>
      <svg viewBox="0 0 120 120" className="absolute inset-0" style={{ animation: "spin-slow 22s linear infinite" }}>
        <defs>
          <path id="circ" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
        </defs>
        <text className="mono" fill="currentColor" fontSize="7.4">
          <textPath href="#circ" textLength="291" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-[34%] grid place-items-center rounded-full bg-accent">
        <svg viewBox="0 0 16 16" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 2.5v11M3.5 9 8 13.5 12.5 9" />
        </svg>
      </span>
    </div>
  );
}

export function Hero() {
  const ready = useIntroReady();

  return (
    <section
      id="hero"
      data-theme="paper"
      className="relative isolate min-h-[100svh] overflow-hidden"
      aria-label="Introduction"
    >
      <div className="absolute inset-0 -z-10">
        <ContourField />
      </div>

      {/* hanging ID card */}
      <div className="pointer-events-none absolute right-[clamp(5.5rem,9vw,9rem)] top-[-12vh] z-20 hidden lg:block">
        <div className="pointer-events-auto">
          <Fade when={ready} y={-60} delay={0.2}>
            <IdCard />
          </Fade>
        </div>
      </div>

      <div className="wrap relative z-10 flex min-h-[100svh] flex-col justify-between pb-[calc(1.5rem+clamp(1.5rem,3.5vw,3rem))] pt-24 sm:pt-28">
        <div className="flex flex-col gap-8">
          <Fade when={ready} delay={0.05} y={14} className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="eyebrow">
              <b>●</b> Charan N N
            </span>
            <span className="mono text-faint">{profile.title}</span>
            <span className="mono hidden text-faint sm:inline">12.9716° N · 77.5946° E</span>
          </Fade>

          <h1 className="display max-w-[16ch] text-[clamp(3.2rem,7.6vw,8.8rem)] lg:max-w-[12ch]">
            <Split text={"Systems that scale"} when={ready} delay={0.15} stagger={0.07} />
            <Split text={"beyond the *prototype.*"} when={ready} delay={0.35} stagger={0.07} scribble />
          </h1>
        </div>

        <div className="mt-8 flex flex-col gap-9">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[34rem]">
              <Fade when={ready} delay={0.9}>
                <p className="lede !text-fg/80">{profile.intro}</p>
              </Fade>
              <Fade when={ready} delay={1.05} className="mt-7 flex flex-wrap items-center gap-3">
                <Btn onClick={() => scrollToId("production")} arrow="down">
                  See the work
                </Btn>
                <Btn href={RESUME} external variant="line">
                  Résumé
                </Btn>
              </Fade>
            </div>
            <Fade when={ready} delay={1.15} className="hidden text-fg lg:block">
              <Badge />
            </Fade>
          </div>

          {/* phones & tablets: the ID card, resting (no lanyard) */}
          <Fade when={ready} delay={1.1} y={30} className="mx-auto lg:hidden">
            <IdCard hang={false} />
          </Fade>

          {/* proof strip */}
          <Fade when={ready} delay={1.25} y={20}>
            <dl className="grid grid-cols-2 gap-y-5 border-t border-hair pt-5 md:grid-cols-4">
              {metrics.map((m) => (
                <div key={m.label} className="md:border-l md:border-hair md:pl-6 first:md:border-l-0 first:md:pl-0">
                  <dt className="display text-[clamp(2rem,3.4vw,3.3rem)]">
                    {ready ? <Odometer value={m.value} prefix={m.prefix} suffix={m.suffix} /> : <span className="opacity-0">0</span>}
                  </dt>
                  <dd className="mono mt-1.5 !normal-case !tracking-normal text-mute">{m.label}</dd>
                </div>
              ))}
            </dl>
          </Fade>
        </div>
      </div>
    </section>
  );
}
