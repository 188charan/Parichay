"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { photography, macroShots } from "@/data/photography";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { Odometer } from "@/components/ui2/Odometer";

/** Native pixel sizes, so each tile reserves the exact aspect ratio. */
const DIMS: Record<string, [number, number]> = {
  "macro-01": [1744, 1326],
  "macro-02": [1500, 2000],
  "macro-03": [1280, 960],
  "macro-04": [960, 1280],
  "macro-05": [2328, 3213],
  "macro-06": [1464, 1691],
  "macro-07": [1548, 2064],
  "macro-08": [2000, 1500],
};
const ZOOM = 2.6;
const LENS = 168;

function Tile({ src, caption, n }: { src: string; caption: string; n: number }) {
  const key = src.split("/").pop()!.replace(/\.\w+$/, "");
  const [w, h] = DIMS[key] ?? [4, 3];
  const box = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  const onMove = (e: React.PointerEvent) => {
    const b = box.current;
    const l = lens.current;
    if (!b || !l) return;
    const r = b.getBoundingClientRect();
    const x = e.clientX - r.left;
    const yy = e.clientY - r.top;
    if (!loaded.current) {
      l.style.backgroundImage = `url(${src})`;
      loaded.current = true;
    }
    l.style.transform = `translate(${x - LENS / 2}px, ${yy - LENS / 2}px)`;
    l.style.backgroundSize = `${r.width * ZOOM}px ${r.height * ZOOM}px`;
    l.style.backgroundPosition = `${LENS / 2 - x * ZOOM}px ${LENS / 2 - yy * ZOOM}px`;
  };

  return (
    <figure className="mb-5 break-inside-avoid">
      <Fade y={40}>
        <div
          ref={box}
          data-cursor="view"
          data-cursor-label="LOUPE"
          onPointerMove={onMove}
          className="macro-tile group relative overflow-hidden rounded-[1.25rem] bg-[var(--soft)]"
          style={{ aspectRatio: `${w} / ${h}` }}
        >
          <motion.div className="absolute inset-[-6%]" style={{ y }}>
            <Image src={src} alt={`Macro photograph: ${caption}`} fill sizes="(min-width: 1024px) 24vw, 46vw" className="object-cover" />
          </motion.div>
          <div
            ref={lens}
            aria-hidden
            className="macro-lens pointer-events-none absolute left-0 top-0 rounded-full"
            style={{ width: LENS, height: LENS, backgroundRepeat: "no-repeat" }}
          />
        </div>
      </Fade>
      <figcaption className="mono mt-3 flex items-center justify-between text-mute">
        <span>No. {String(n).padStart(2, "0")}</span>
        <span className="text-fg">{caption}</span>
      </figcaption>
    </figure>
  );
}

export function Macro() {
  return (
    <section id="macro" data-theme="ink" className="sheet overflow-hidden">
      <div className="wrap">
        <Fade><span className="eyebrow"><b>12</b> {photography.eyebrow}</span></Fade>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <h2 className="display text-[clamp(3.4rem,10.5vw,10.5rem)]">
            <Split text={"MACRO\n*worlds.*"} stagger={0.09} scribble />
          </h2>
          <div className="flex flex-col gap-6 pb-2">
            <Fade><p className="lede">{photography.supporting}</p></Fade>
            <Fade delay={0.1} className="flex items-end gap-4">
              <span className="display text-[clamp(4.5rem,8vw,7rem)] text-accent"><Odometer value={photography.count} suffix="+" /></span>
              <span className="mono mb-3 text-mute">{photography.countLabel}</span>
            </Fade>
          </div>
        </div>

        <div className="mt-16 columns-2 gap-5 md:columns-3 lg:columns-4">
          {macroShots.map((s, i) => (
            <Tile key={s.src} src={s.src} caption={s.caption} n={i + 1} />
          ))}
        </div>
        <p className="ital mt-6 max-w-xl text-[1.35rem] text-mute">{photography.note}</p>
      </div>

      <style>{`
        .macro-lens { opacity: 0; transform: scale(.4); box-shadow: 0 0 0 3px var(--color-paper), 0 18px 40px -8px rgba(0,0,0,.6); transition: opacity .25s; will-change: transform; }
        .macro-tile:hover .macro-lens { opacity: 1; }
      `}</style>
    </section>
  );
}
