"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { systemDetails, projectDetails, type DetailMeta } from "@/data/detailPages";
import { Footer } from "@/components/chrome/Footer";
import { Split } from "@/components/ui2/Split";
import { Fade } from "@/components/ui2/Fade";
import { Magnetic } from "@/components/ui2/Magnetic";
import { Btn } from "@/components/ui2/Btn";
import { Sect, Chip, type Theme } from "./blocks";
import "./detail.css";

import { MigrationPage } from "./pages/MigrationPage";
import { IncidentPage } from "./pages/IncidentPage";
import { DbOptimizationPage } from "./pages/DbOptimizationPage";
import { PerformancePage } from "./pages/PerformancePage";
import { PartnerPage } from "./pages/PartnerPage";
import { EmiPage } from "./pages/EmiPage";
import { RbacPage } from "./pages/RbacPage";
import { BiPage } from "./pages/BiPage";
import { AiPage } from "./pages/AiPage";
import { AadhaarPage } from "./pages/AadhaarPage";
import { AnnamruthaPage } from "./pages/AnnamruthaPage";

const HERO: Record<string, { theme: Theme; title: string; sub?: string }> = {
  migration: { theme: "forest", title: "10,000 users.\n*Zero downtime.*", sub: "VISA → RuPay Card Migration" },
  incident: { theme: "ink", title: "When production breaks,\nthe system *responds.*" },
  "db-optimization": { theme: "sand", title: "~45% average\npayload *reduction.*" },
  performance: { theme: "paper", title: "30% *faster.*" },
  partner: { theme: "bone", title: "40% faster partner\n*onboarding*" },
  emi: { theme: "sun", title: "EMI\n*conversion*" },
  rbac: { theme: "ink", title: "Access should be\n*designed,* not assumed." },
  bi: { theme: "forest", title: "From data\nto *decisions*" },
  ai: { theme: "ink", title: "Building AI that\nactually *does something.*" },
  aadhaar: { theme: "paper", title: "Multimodal identity\n*verification*" },
  annamrutha: { theme: "sand", title: "Food. People.\n*Impact.*" },
};

const PAGES: Record<string, React.ComponentType> = {
  migration: MigrationPage,
  incident: IncidentPage,
  "db-optimization": DbOptimizationPage,
  performance: PerformancePage,
  partner: PartnerPage,
  emi: EmiPage,
  rbac: RbacPage,
  bi: BiPage,
  ai: AiPage,
  aadhaar: AadhaarPage,
  annamrutha: AnnamruthaPage,
};

interface Props {
  kind: "systems" | "projects";
  slug: string;
}

function Contours() {
  return (
    <svg aria-hidden className="contour-spin pointer-events-none absolute -right-[18%] top-[-10%] h-[90vmin] w-[90vmin] opacity-[0.13]" viewBox="0 0 400 400" fill="none" stroke="currentColor" strokeWidth="1">
      {Array.from({ length: 16 }, (_, i) => (
        <ellipse key={i} cx="200" cy="200" rx={16 + i * 12} ry={12 + i * 10} transform={`rotate(${i * 7} 200 200)`} />
      ))}
    </svg>
  );
}

export function DetailShell({ kind, slug }: Props) {
  const siblings = kind === "systems" ? systemDetails : projectDetails;
  const idx = siblings.findIndex((d) => d.slug === slug);
  const current = siblings[idx];
  const next = siblings[(idx + 1) % siblings.length];
  const prev = siblings[(idx - 1 + siblings.length) % siblings.length];
  const others = siblings.filter((d) => d.slug !== slug);
  const hero = HERO[slug];
  const Page = PAGES[slug];

  const backHref = kind === "systems" ? "/#production" : "/#projects";
  const backLabel = kind === "systems" ? "Production systems" : "Projects";
  const kindLabel = kind === "systems" ? "Production system" : "Project";

  return (
    <>
      <main id="main">
        {/* ---------- hero ---------- */}
        <section data-theme={hero.theme} className="relative isolate flex min-h-[88svh] flex-col justify-end overflow-hidden pb-[clamp(5rem,12vh,8rem)] pt-32">
          <Contours />
          <span
            aria-hidden
            className="display pointer-events-none absolute right-[4vw] top-24 select-none text-[clamp(8rem,24vw,22rem)] leading-none text-transparent"
            style={{ WebkitTextStroke: "1.5px color-mix(in oklab, var(--fg) 22%, transparent)" }}
          >
            {current.index}
          </span>

          <div className="wrap relative z-10">
            <Fade y={12} className="mb-10">
              <Link href={backHref} className="mono ulink group inline-flex items-center gap-2" data-lock>
                <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span> {backLabel}
              </Link>
            </Fade>

            <Fade y={12} delay={0.05} className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="eyebrow">
                <b>{current.index}</b> {kindLabel}
              </span>
              <span className="mono text-mute">{current.theme}</span>
            </Fade>

            <h1 className="display max-w-[14ch] text-[clamp(2.9rem,9vw,9.2rem)] sm:max-w-[18ch]">
              <Split text={hero.title} when delay={0.1} stagger={0.06} scribble />
            </h1>

            {hero.sub && (
              <Fade delay={0.7} className="mt-6">
                <p className="ital text-[clamp(1.4rem,2.6vw,2.2rem)] text-accent">{hero.sub}</p>
              </Fade>
            )}

            <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,34rem)_1fr] lg:items-end">
              <Fade delay={0.8}>
                <p className="lede !text-fg/80">{current.blurb}</p>
              </Fade>
              {current.stack && (
                <Fade delay={0.95} className="flex flex-wrap gap-2 lg:justify-end">
                  {current.stack.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </Fade>
              )}
            </div>
          </div>
        </section>

        {/* ---------- bespoke body ---------- */}
        <Page />

        {/* ---------- pager ---------- */}
        <Sect theme="ink" className="!pb-0">
          <div className="grid gap-px overflow-hidden rounded-[1.5rem] border border-hair bg-[var(--hair)] md:grid-cols-2">
            {[
              { d: prev, dir: "Previous" },
              { d: next, dir: "Next" },
            ].map(({ d, dir }) => (
              <Link
                key={dir}
                href={`/${kind}/${d.slug}`}
                className="group relative flex min-h-[16rem] flex-col justify-between overflow-hidden bg-base p-7 sm:p-10"
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-y-100" aria-hidden />
                <span className="mono relative z-10 flex items-center justify-between transition-colors duration-500 group-hover:text-[var(--accent-ink)]">
                  <span>{dir} · {d.index}</span>
                  <span className="text-xl transition-transform duration-500 group-hover:translate-x-2">{dir === "Next" ? "→" : "←"}</span>
                </span>
                <span className="display-md relative z-10 text-[clamp(1.8rem,3.6vw,3.2rem)] transition-colors duration-500 group-hover:text-[var(--accent-ink)]">
                  {d.title}
                </span>
              </Link>
            ))}
          </div>
        </Sect>

        {/* ---------- more rail ---------- */}
        <Sect theme="ink" flush className="!pt-[clamp(4rem,9vh,7rem)] !pb-[clamp(4rem,9vh,7rem)]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">More {backLabel.toLowerCase()}</p>
              <h2 className="display mt-4 text-[clamp(2.2rem,5vw,4.5rem)]">
                <Split text="Keep *exploring*" />
              </h2>
            </div>
            <Magnetic>
              <Btn href={backHref} variant="line">{`All ${backLabel.toLowerCase()}`}</Btn>
            </Magnetic>
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((d: DetailMeta, i) => (
              <motion.li
                key={d.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ delay: (i % 3) * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={`/${kind}/${d.slug}`}
                  className="group flex h-full flex-col gap-3 rounded-2xl bg-soft p-6 transition-transform duration-500 hover:-translate-y-1.5"
                >
                  <span className="flex items-center justify-between">
                    <span className="mono text-accent">{d.index}</span>
                    <span className="transition-transform duration-500 group-hover:rotate-45">↗</span>
                  </span>
                  <span className="display-md text-[1.45rem]">{d.title}</span>
                  <span className="mt-auto text-sm leading-snug text-mute">{d.blurb}</span>
                </Link>
              </motion.li>
            ))}
          </ul>
        </Sect>
      </main>
      <Footer />
    </>
  );
}
