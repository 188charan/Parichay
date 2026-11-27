"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { projectDetails } from "@/data/detailPages";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { AiVisual, AadhaarVisual, AnnaVisual, ProjectVisualStyles } from "@/components/home/ProjectVisuals";

const THEMES = ["sun", "haze", "moss"] as const;
const VISUALS = [AiVisual, AadhaarVisual, AnnaVisual];

function Card({ i }: { i: number }) {
  const p = projectDetails[i];
  const Visual = VISUALS[i];
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.35]);

  return (
    <li ref={ref} className="relative h-[92vh] min-h-[34rem]">
      <motion.div
        data-theme={THEMES[i]}
        className="sticky overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:p-12"
        style={{ top: `calc(5.5rem + ${i * 1.6}rem)`, scale, transformOrigin: "50% 0%" }}
      >
        <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="mono rounded-full bg-fg px-3 py-1.5 text-[var(--bg)]">{p.index}</span>
              <span className="mono text-mute">{p.theme}</span>
            </div>
            <h3 className="display text-[clamp(2.4rem,5.2vw,5rem)]">{p.title}</h3>
            <p className="max-w-lg text-[1.08rem] leading-relaxed text-fg/80">{p.blurb}</p>
            {p.stack && (
              <div className="flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <span key={t} className="chip !text-fg">{t}</span>
                ))}
              </div>
            )}
            <div>
              <Link href={`/projects/${p.slug}`} className="btn btn-solid">
                <span className="roll"><span>View project</span><span aria-hidden>View project</span></span>
                <span className="arrow">
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M4 12 12 4M5.5 4H12v6.5" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>

          <div className="relative aspect-[7/4] rounded-[1.4rem] bg-[color-mix(in_oklab,var(--fg)_8%,transparent)] p-4 sm:p-6">
            <span className="mono absolute left-4 top-4 text-mute">fig. {String(i + 1).padStart(2, "0")}</span>
            <Visual />
          </div>
        </div>
        {/* darken as the next card covers this one */}
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-ink" style={{ opacity: dim }} />
      </motion.div>
    </li>
  );
}

export function Projects() {
  return (
    <section id="projects" data-theme="ink" className="sheet">
      <ProjectVisualStyles />
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Fade><span className="eyebrow"><b>07</b> Projects</span></Fade>
            <h2 className="display mt-6 text-[clamp(3rem,8.6vw,8.6rem)]">
              <Split text={"Things I’ve *built.*"} stagger={0.07} scribble />
            </h2>
          </div>
          <Fade className="max-w-md">
            <p className="lede">
              Systems built outside production work — from AI document intelligence to
              biometric verification. Open any for the full architecture.
            </p>
          </Fade>
        </div>

        <ul className="mt-16">
          {projectDetails.map((_, i) => (
            <Card key={i} i={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
