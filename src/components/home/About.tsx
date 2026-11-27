"use client";

import Image from "next/image";
import { about } from "@/data/philosophy";
import { profile } from "@/data/profile";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";

/** Field-note about: a spinning-ring portrait and a dotted-leader spec sheet. */
export function About() {
  const rows: Array<[string, string]> = [
    ["Role", about.title],
    ["Location", about.location],
    ["Degree", about.degree],
    ["Institute", about.institute],
    ["Years", about.years],
    ["CGPA", about.cgpa],
  ];
  const ring = "CHARAN N N • FULL STACK DEVELOPER • BENGALURU • FINTECH × AI × SYSTEMS • ";

  return (
    <section id="about" data-theme="paper" className="sheet">
      <div className="wrap">
        <Fade><span className="eyebrow"><b>11</b> About</span></Fade>
        <div className="mt-10 grid gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center">
          <Fade y={40} className="relative mx-auto w-full max-w-[26rem]">
            <div className="relative aspect-square">
              <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full text-fg" style={{ animation: "spin-slow 30s linear infinite" }} aria-hidden>
                <defs>
                  <path id="aboutRing" d="M100,100 m-90,0 a90,90 0 1,1 180,0 a90,90 0 1,1 -180,0" />
                </defs>
                <text className="mono" fill="currentColor" fontSize="8.6">
                  <textPath href="#aboutRing" textLength="560" lengthAdjust="spacing">{ring}</textPath>
                </text>
              </svg>
              <div className="group absolute inset-[11%] overflow-hidden rounded-full bg-forest ring-4 ring-accent ring-offset-4 ring-offset-[var(--bg)]" data-cursor="view" data-cursor-label="HI">
                <Image src={profile.avatar} alt="Illustrated portrait of Charan N N" fill sizes="360px" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" style={{ transform: undefined }} />
              </div>
            </div>
          </Fade>

          <div>
            <h2 className="display text-[clamp(3rem,7.6vw,7.4rem)]">
              <Split text={"Hello, I’m\n*Charan.*"} stagger={0.08} scribble />
            </h2>
            <Fade delay={0.15}>
              <p className="lede mt-8 max-w-lg !text-fg/80">{profile.intro}</p>
            </Fade>

            <dl className="mt-10">
              {rows.map(([k, v], i) => (
                <Fade as="div" key={k} delay={i * 0.05} y={14} className="flex items-baseline gap-3 border-b border-hair py-4">
                  <dt className="mono shrink-0 text-mute">{k}</dt>
                  <span aria-hidden className="mb-1 min-w-4 flex-1 border-b border-dotted border-[var(--faint)]" />
                  <dd className="text-right font-semibold">{v}</dd>
                </Fade>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
