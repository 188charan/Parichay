"use client";

import { profile, contact } from "@/data/profile";
import { getLenis } from "@/lib/lenisInstance";
import { Marquee } from "@/components/ui2/Marquee";

/**
 * Closing footer: an oversized wordmark, direct contact, and a "back to base
 * camp" control. Shared by the homepage and every detail page.
 */
export function Footer() {
  const year = new Date().getFullYear();

  const toTop = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { duration: 2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer data-theme="ink" className="relative overflow-hidden">
      <div className="border-y border-hair py-4">
        <Marquee speed={46}>
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="mono flex items-center gap-8 pr-8 text-mute">
              <span>Fintech × AI × Systems</span>
              <span className="text-accent">✺</span>
              <span>Built for production</span>
              <span className="text-accent">✺</span>
              <span className="deva !text-base !normal-case !tracking-normal">परिचय</span>
              <span className="text-accent">✺</span>
            </span>
          ))}
        </Marquee>
      </div>

      <div className="wrap pb-10 pt-16">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md">
            <p className="ital text-[clamp(1.6rem,3vw,2.4rem)] leading-tight">
              Have a system worth building?
            </p>
            <a
              href={`mailto:${contact.email}`}
              className="display-md ulink mt-4 inline-block text-[clamp(1.3rem,2.4vw,2rem)] text-accent"
            >
              {contact.email}
            </a>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-6">
            <div className="flex flex-col gap-2">
              <span className="mono text-faint">Elsewhere</span>
              {contact.links
                .filter((l) => ["github", "linkedin", "leetcode"].includes(l.key))
                .map((l) => (
                  <a key={l.key} href={l.href} target="_blank" rel="noopener noreferrer" className="ulink w-fit text-sm">
                    {l.label} ↗
                  </a>
                ))}
            </div>
            <div className="flex flex-col gap-2">
              <span className="mono text-faint">Reach</span>
              <a href={`tel:${contact.phone}`} className="ulink w-fit text-sm">
                {contact.phone}
              </a>
              <span className="text-sm text-mute">{profile.location}</span>
            </div>
            <button
              type="button"
              onClick={toTop}
              className="group flex flex-col items-start gap-2 text-left"
            >
              <span className="mono text-faint">Descend</span>
              <span className="flex items-center gap-3 text-sm">
                Back to base camp
                <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-[var(--accent-ink)] transition-transform duration-500 group-hover:-translate-y-1.5">
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M8 13.5v-11M3.5 7 8 2.5 12.5 7" />
                  </svg>
                </span>
              </span>
            </button>
          </div>
        </div>

        <p
          aria-hidden
          className="display mt-16 select-none text-center text-[clamp(3.5rem,17.5vw,19rem)] leading-[0.8] text-transparent"
          style={{ WebkitTextStroke: "1.5px color-mix(in oklab, var(--fg) 30%, transparent)" }}
        >
          CHARAN N N
        </p>

        <div className="mono mt-8 flex flex-wrap items-center justify-between gap-3 text-faint">
          <span>
            © {year} {profile.name}
          </span>
          <span>Designed &amp; built by hand · Next.js · Motion · GSAP · WebGL</span>
        </div>
      </div>
    </footer>
  );
}
