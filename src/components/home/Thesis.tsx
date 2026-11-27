"use client";

import { whatIDoHeadline, whatIDoStatements, whatIDoProof } from "@/data/whatIDo";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { Marquee } from "@/components/ui2/Marquee";

/**
 * "I build systems." — thesis as an interactive index. Each capability is a
 * giant row; hovering floods it with the accent colour and reveals the real
 * proof point behind the claim.
 */
export function Thesis() {
  return (
    <section id="thesis" data-theme="ink" className="sheet overflow-hidden">
      {/* outlined ticker */}
      <div className="-mt-6 mb-16 select-none" aria-hidden>
        <Marquee speed={60}>
          {whatIDoStatements.map((s) => (
            <span
              key={s}
              className="display flex items-center gap-10 pr-10 text-[clamp(3rem,8vw,7.5rem)] text-transparent"
              style={{ WebkitTextStroke: "1.5px color-mix(in oklab, var(--fg) 38%, transparent)" }}
            >
              {s}
              <span className="text-accent" style={{ WebkitTextStroke: 0 }}>✺</span>
            </span>
          ))}
        </Marquee>
      </div>

      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Fade><span className="eyebrow"><b>01</b> Thesis</span></Fade>
            <h2 className="display mt-6 text-[clamp(3.6rem,11vw,11.5rem)]">
              <Split text={"I build\n*systems.*"} stagger={0.09} scribble />
            </h2>
          </div>
          <Fade delay={0.2} className="max-w-sm pb-3">
            <p className="lede">
              Eight things I do end-to-end, and the production work that proves each one.
            </p>
          </Fade>
        </div>

        <ul className="mt-20 border-t border-hair" aria-label="Capabilities">
          {whatIDoStatements.map((s, i) => (
            <Fade as="li" key={s} delay={i * 0.04} y={22} className="border-b border-hair">
              <div className="thesis-row group relative flex flex-col gap-2 overflow-hidden py-6 sm:py-7 md:flex-row md:items-center md:gap-8" data-lock>
                {/* flood fill */}
                <span aria-hidden className="thesis-fill absolute inset-0 -z-0 origin-bottom bg-accent" />
                <span className="mono relative z-10 w-10 shrink-0 text-accent transition-colors duration-500 group-hover:text-[var(--accent-ink)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="display-md relative z-10 text-[clamp(1.9rem,4.8vw,4.4rem)] transition-all duration-500 group-hover:translate-x-4 group-hover:text-[var(--accent-ink)]">
                  {s}
                </span>
                <span className="relative z-10 text-[0.95rem] text-mute transition-colors duration-500 group-hover:text-[var(--accent-ink)] md:ml-auto md:max-w-[19rem] md:text-right md:opacity-0 md:translate-y-2 md:transition-all md:group-hover:translate-y-0 md:group-hover:opacity-100">
                  {whatIDoProof[i]}
                </span>
                <svg viewBox="0 0 16 16" className="relative z-10 hidden h-6 w-6 shrink-0 -rotate-45 text-faint transition-all duration-500 group-hover:rotate-0 group-hover:text-[var(--accent-ink)] md:block" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
                </svg>
              </div>
            </Fade>
          ))}
        </ul>
        <p className="sr-only">{whatIDoHeadline}</p>
      </div>

      <style>{`
        .thesis-fill { transform: scaleY(0); transition: transform .6s var(--ease-expo); }
        .thesis-row:hover .thesis-fill { transform: scaleY(1); }
        .thesis-row { padding-inline: .25rem; transition: padding .5s var(--ease-expo); }
        .thesis-row:hover { padding-inline: 1.25rem; }
      `}</style>
    </section>
  );
}
