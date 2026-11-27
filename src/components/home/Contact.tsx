"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { contact, profile } from "@/data/profile";
import { contactSection } from "@/data/philosophy";
import { ContourField } from "@/components/hero/ContourField";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { Magnetic } from "@/components/ui2/Magnetic";

/**
 * The summit. Golden-hour yellow, a sun that rises as you arrive, the same
 * living contour map as the hero (now sun-coloured), and one giant email.
 */
export function Contact() {
  const sec = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll({ target: sec, offset: ["start end", "end end"] });
  const sunY = useTransform(scrollYProgress, [0, 1], ["70%", "8%"]);
  const sunScale = useTransform(scrollYProgress, [0, 1], [0.85, 1.1]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const links = contact.links.filter((l) => ["github", "linkedin", "leetcode", "resume"].includes(l.key));
  const ring = "LET’S TALK • LET’S TALK • LET’S TALK • LET’S TALK • LET’S TALK • ";

  return (
    <section id="contact" ref={sec} data-theme="sun" className="sheet relative overflow-hidden">
      <div className="absolute inset-0 -z-0 opacity-90" aria-hidden>
        <ContourField bg="#f6b93b" ink="#121a12" accent="#ef4a1e" density={11} inkAlpha={0.13} />
      </div>
      {/* the sun */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 aspect-square w-[min(80vw,64rem)] -translate-x-1/2 rounded-full"
        style={{
          y: sunY,
          scale: sunScale,
          background: "radial-gradient(circle at 50% 45%, #fff7dc 0%, #ffe9a8 38%, rgba(255,214,120,0) 70%)",
          opacity: 0.85,
        }}
      />

      <div className="wrap relative z-10">
        <Fade><span className="eyebrow"><b>14</b> The summit</span></Fade>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <h2 className="display text-[clamp(3.4rem,10.4vw,10.6rem)]">
            <Split text={"Have a\n*system* worth\nbuilding?"} stagger={0.08} scribble />
          </h2>
          <Fade delay={0.3} className="relative mx-auto hidden h-52 w-52 lg:block">
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" style={{ animation: "spin-slow 22s linear infinite" }} aria-hidden>
              <defs><path id="cRing" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" /></defs>
              <text className="mono" fill="currentColor" fontSize="9"><textPath href="#cRing" textLength="548" lengthAdjust="spacing">{ring}</textPath></text>
            </svg>
            <div className="absolute inset-[13%] overflow-hidden rounded-full bg-forest ring-2 ring-ink">
              <Image src={profile.avatar} alt="" fill sizes="160px" className="object-cover" />
            </div>
          </Fade>
        </div>

        <Fade delay={0.1} className="mt-8 max-w-xl">
          <p className="ital text-[clamp(1.6rem,3vw,2.5rem)] leading-tight">{contactSection.supporting}</p>
        </Fade>

        {/* the email */}
        <div className="mt-14 flex flex-col gap-4">
          <Magnetic strength={0.18}>
            <button
              type="button"
              onClick={copy}
              data-lock
              className="group relative text-left"
              aria-label={`Copy email address ${contact.email}`}
            >
              <span className="display block text-[clamp(1.6rem,6.2vw,6.4rem)] leading-[1] transition-colors duration-500 group-hover:text-accent">
                {contact.email}
              </span>
              <span className="absolute -bottom-2 left-0 h-[5px] w-full origin-left scale-x-100 bg-ink transition-transform duration-700 group-hover:bg-accent" />
            </button>
          </Magnetic>
          <div className="mono flex flex-wrap items-center gap-x-6 gap-y-2 text-fg/70">
            <span className="flex items-center gap-2">
              <span className={copied ? "text-accent" : ""}>{copied ? "✓ Copied to clipboard" : "Click to copy"}</span>
            </span>
            <a href={`mailto:${contact.email}`} className="ulink">or open in mail ↗</a>
          </div>
        </div>

        <ul className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((l, i) => {
            const external = l.href.startsWith("http") || l.key === "resume";
            return (
              <Fade as="li" key={l.key} delay={i * 0.07} y={30}>
                <a
                  href={l.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="contact-link group relative flex items-center justify-between overflow-hidden rounded-full px-7 py-6"
                >
                  <span aria-hidden className="contact-fill absolute inset-0 origin-left bg-ink" />
                  <span className="display-md relative z-10 text-[1.5rem] transition-colors duration-500 group-hover:text-sun">{l.label}</span>
                  <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full bg-ink text-sun transition-all duration-500 group-hover:rotate-45 group-hover:bg-sun group-hover:text-ink">
                    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M4 12 12 4M5.5 4H12v6.5" />
                    </svg>
                  </span>
                </a>
              </Fade>
            );
          })}
        </ul>
      </div>

      <style>{`
        .contact-link { box-shadow: inset 0 0 0 2px var(--color-ink); }
        .contact-fill { transform: scaleX(0); transition: transform .6s var(--ease-expo); }
        .contact-link:hover .contact-fill { transform: scaleX(1); }
      `}</style>
    </section>
  );
}
