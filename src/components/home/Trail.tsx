"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useScroll } from "motion/react";
import { GraduationCap, Network, Landmark, type LucideIcon } from "lucide-react";
import { journey, nokia, spense } from "@/data/experience";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { Btn } from "@/components/ui2/Btn";
import { Odometer } from "@/components/ui2/Odometer";
import { scrollToId } from "@/lib/lenisInstance";
import { cn } from "@/lib/cn";

const ICONS: Record<string, LucideIcon> = {
  education: GraduationCap,
  nokia: Network,
  spense: Landmark,
};

function Marker({ id, setRef }: { id: string; setRef: (el: HTMLDivElement | null) => void }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reached = useInView(ref, { margin: "0px 0px -45% 0px", once: true });
  const Icon = ICONS[id];
  return (
    <div
      ref={(el) => {
        ref.current = el;
        setRef(el);
      }}
      className={cn(
        "relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 transition-all duration-700",
        reached ? "scale-100 border-accent bg-accent text-[var(--accent-ink)]" : "scale-90 border-hair bg-base text-faint",
      )}
    >
      <Icon className="h-6 w-6" aria-hidden />
      {reached && (
        <span className="absolute inset-0 rounded-full border-2 border-accent" style={{ animation: "ping-ring 1.6s var(--ease-expo) 1" }} />
      )}
    </div>
  );
}

export function Trail() {
  const wrap = useRef<HTMLDivElement>(null);
  const markers = useRef<(HTMLDivElement | null)[]>([]);
  const pathRef = useRef<SVGPathElement>(null);
  const hiker = useRef<SVGGElement>(null);
  const [d, setD] = useState("");
  const [size, setSize] = useState({ w: 0, h: 0 });

  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start 65%", "end 55%"] });

  const build = useCallback(() => {
    const root = wrap.current;
    if (!root) return;
    const rb = root.getBoundingClientRect();
    const pts = markers.current
      .filter((m): m is HTMLDivElement => !!m)
      .map((m) => {
        const r = m.getBoundingClientRect();
        return { x: r.left - rb.left + r.width / 2, y: r.top - rb.top + r.height / 2 };
      });
    if (pts.length < 2) return;
    const wide = rb.width >= 1024;
    const bulge = wide ? Math.min(rb.width * 0.17, 230) : 26;
    let path = `M ${pts[0].x} 0 L ${pts[0].x} ${pts[0].y - 28}`;
    path += ` L ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const s = i % 2 === 0 ? -1 : 1;
      const dy = b.y - a.y;
      path += ` C ${a.x + s * bulge} ${a.y + dy * 0.28}, ${a.x + s * bulge} ${a.y + dy * 0.72}, ${b.x} ${b.y}`;
    }
    const last = pts[pts.length - 1];
    path += ` L ${last.x} ${rb.height}`;
    setD(path);
    setSize({ w: rb.width, h: rb.height });
  }, []);

  useEffect(() => {
    const root = wrap.current;
    if (!root) return;
    const t = window.setTimeout(build, 60);
    const ro = new ResizeObserver(build);
    ro.observe(root);
    return () => {
      window.clearTimeout(t);
      ro.disconnect();
    };
  }, [build]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const path = pathRef.current;
    const g = hiker.current;
    if (!path || !g) return;
    const len = path.getTotalLength();
    const pt = path.getPointAtLength(Math.min(1, Math.max(0, p)) * len);
    g.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
  });

  return (
    <section id="trail" data-theme="sand" className="sheet overflow-hidden">
      <div className="wrap">
        <Fade><span className="eyebrow"><b>03</b> The trail so far</span></Fade>
        <h2 className="display mt-6 max-w-[13ch] text-[clamp(3rem,8.6vw,8.6rem)]">
          <Split text={"Three camps on the *climb.*"} stagger={0.07} scribble />
        </h2>

        <div ref={wrap} className="relative mt-20 pb-6">
          {/* path */}
          {d && (
            <svg
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 z-0 overflow-visible"
              width={size.w}
              height={size.h}
              viewBox={`0 0 ${size.w} ${size.h}`}
              fill="none"
            >
              <path d={d} stroke="var(--hair)" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
              <motion.path
                ref={pathRef}
                d={d}
                stroke="var(--accent)"
                strokeWidth="3.5"
                strokeLinecap="round"
                style={{ pathLength: scrollYProgress }}
              />
              <g ref={hiker}>
                <circle r="16" fill="var(--accent)" opacity="0.18" style={{ animation: "ping-ring 2s ease-out infinite", transformOrigin: "center", transformBox: "fill-box" }} />
                <circle r="7.5" fill="var(--accent)" stroke="var(--bg)" strokeWidth="3" />
              </g>
            </svg>
          )}

          <ol className="relative z-10 flex flex-col gap-16 lg:gap-24">
            {journey.map((stop, i) => {
              const right = i % 2 === 0;
              return (
                <li key={stop.id} className="relative grid grid-cols-[auto_1fr] items-start gap-x-5 lg:grid-cols-[1fr_auto_1fr] lg:gap-x-12">
                  {/* marker — col 1 on mobile, centre col on desktop */}
                  <div className="lg:order-2 lg:col-start-2">
                    <Marker id={stop.id} setRef={(el) => (markers.current[i] = el)} />
                  </div>

                  <Fade
                    x={right ? 40 : -40}
                    y={20}
                    className={cn(
                      "min-w-0 rounded-[1.75rem] bg-[var(--soft)] p-6 shadow-[0_1px_0_var(--hair)] sm:p-8 lg:max-w-[34rem]",
                      right ? "lg:order-3 lg:col-start-3" : "lg:order-1 lg:col-start-1 lg:justify-self-end",
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="mono text-accent">{stop.period}</span>
                      {stop.id === "spense" && (
                        <span className="mono flex items-center gap-2 text-faint">
                          <span className="h-2 w-2 rounded-full bg-moss" style={{ animation: "blink 1.4s steps(1) infinite" }} />
                          Now
                        </span>
                      )}
                    </div>
                    <h3 className="display-md mt-4 text-[clamp(1.7rem,3vw,2.6rem)]">{stop.title}</h3>
                    <p className="ital mt-2 text-[1.35rem] text-mute">{stop.org}</p>

                    {stop.id === "education" && (
                      <p className="mt-6 flex items-baseline gap-3">
                        <span className="display text-5xl">{stop.detail?.replace("CGPA: ", "")}</span>
                        <span className="mono text-faint">CGPA</span>
                      </p>
                    )}

                    {stop.id === "nokia" && (
                      <div className="mt-6 flex flex-col gap-6">
                        <p className="ital text-[1.5rem] leading-snug">“Before fintech, there was network automation.”</p>
                        <ul className="flex flex-col gap-3 text-[0.98rem] text-mute">
                          {nokia.contributions.map((c) => (
                            <li key={c} className="flex gap-3">
                              <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                              {c}
                            </li>
                          ))}
                        </ul>
                        <div className="flex items-end justify-between gap-4 border-t border-hair pt-5">
                          <div className="flex flex-wrap gap-2">
                            {nokia.stack.map((t) => (
                              <span key={t} className="chip">{t}</span>
                            ))}
                          </div>
                          <div className="shrink-0 text-right">
                            <p className="display text-5xl"><Odometer value={nokia.metric.value} suffix="%" /></p>
                            <p className="mono mt-1 max-w-[8rem] text-faint !normal-case !tracking-normal">{nokia.metric.label}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {stop.id === "spense" && (
                      <div className="mt-6 flex flex-col gap-6">
                        <p className="text-[1.02rem] leading-relaxed text-mute">{spense.intro}</p>
                        <div className="flex flex-wrap gap-2">
                          {spense.stakeholders.map((s) => (
                            <span key={s} className="chip">{s}</span>
                          ))}
                        </div>
                        <div>
                          <Btn onClick={() => scrollToId("production")} arrow="down">
                            See what I shipped
                          </Btn>
                        </div>
                      </div>
                    )}
                  </Fade>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
