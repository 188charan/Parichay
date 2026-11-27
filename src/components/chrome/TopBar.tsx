"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { profile, contact } from "@/data/profile";
import { menuItems } from "@/data/nav";
import { scrollToId, lockScroll } from "@/lib/lenisInstance";
import { themeElementAt } from "@/lib/theme";

const RESUME = contact.links.find((l) => l.key === "resume")?.href ?? "#";

const clockFmt = () =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

function Clock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = clockFmt();
    const tick = () => setTime(fmt.format(new Date()));
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);
  return (
    <span className="mono hidden items-center gap-2 text-[0.68rem] md:flex" aria-label="Local time in Bengaluru">
      <span className="h-1.5 w-1.5 rounded-full bg-moss" style={{ animation: "blink 1.6s steps(1) infinite" }} />
      BLR&nbsp;<span className="tabular-nums">{time ?? "--:--:--"}</span>
    </span>
  );
}

export function TopBar() {
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLElement>(null);
  const openRef = useRef(false);
  const pathname = usePathname();
  const router = useRouter();

  // Re-colour the bar to match whichever surface is scrolling beneath it.
  // While the menu is open the surface is always the forest overlay.
  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    openRef.current = open;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (openRef.current) {
        el.style.setProperty("--bar-fg", "#f4eedf");
        el.style.setProperty("--bar-bg", "#123021");
        return;
      }
      const surface = themeElementAt(window.innerWidth / 2, 44);
      if (!surface) return;
      const cs = getComputedStyle(surface);
      el.style.setProperty("--bar-fg", cs.getPropertyValue("--fg").trim());
      el.style.setProperty("--bar-bg", cs.getPropertyValue("--bg").trim());
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    const t = window.setTimeout(update, 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.clearTimeout(t);
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname, open]);

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => {
      if (pathname === "/") scrollToId(id);
      else router.push(`/#${id}`);
    }, 420);
  };

  return (
    <>
      <header
        ref={barRef}
        data-chrome
        className="fixed inset-x-0 top-0 z-[100] flex items-center justify-between px-[clamp(1rem,3vw,2.5rem)] py-4"
        style={{ color: "var(--bar-fg, var(--color-ink))" }}
      >
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-3"
          aria-label={`${profile.name} — home`}
        >
          <span className="relative grid h-9 w-9 place-items-center rounded-full bg-[var(--bar-fg,var(--color-ink))] text-[var(--bar-bg,var(--color-paper))] transition-transform duration-500 group-hover:rotate-[360deg]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M3 19 9.5 8l4 6.5L16 11l5 8Z" />
            </svg>
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="text-[1.05rem] font-semibold tracking-tight" style={{ fontVariationSettings: '"wdth" 88, "opsz" 24' }}>
              Parichay
            </span>
            <span className="deva mt-0.5 text-[0.8rem] opacity-70">परिचय</span>
          </span>
        </Link>

        <div
          className="flex items-center gap-4 rounded-full py-1.5 pl-5 pr-1.5 backdrop-blur-md"
          style={{
            background: "color-mix(in oklab, var(--bar-bg, var(--color-paper)) 72%, transparent)",
            boxShadow: "inset 0 0 0 1px color-mix(in oklab, var(--bar-fg, var(--color-ink)) 16%, transparent)",
          }}
        >
          <Clock />
          <a
            href={RESUME}
            target="_blank"
            rel="noopener noreferrer"
            className="mono ulink hidden text-[0.68rem] sm:inline"
          >
            Résumé ↗
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-semibold"
            style={{
              background: "var(--bar-fg, var(--color-ink))",
              color: "var(--bar-bg, var(--color-paper))",
              fontVariationSettings: '"wdth" 92',
            }}
          >
            <span className="relative block h-[0.9em] overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "close" : "menu"}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="block leading-[0.9]"
                >
                  {open ? "Close" : "Menu"}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="relative block h-2.5 w-5" aria-hidden>
              <span
                className="absolute left-0 top-0 block h-[2px] w-full bg-current transition-transform duration-500"
                style={{ transform: open ? "translateY(4px) rotate(45deg)" : "none" }}
              />
              <span
                className="absolute bottom-0 left-0 block h-[2px] w-full bg-current transition-transform duration-500"
                style={{ transform: open ? "translateY(-4px) rotate(-45deg)" : "none" }}
              />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            data-lenis-prevent
            data-chrome
            data-theme="forest"
            initial={{ clipPath: "circle(0% at calc(100% - 3.5rem) 2.5rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3.5rem) 2.5rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3.5rem) 2.5rem)" }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[95] flex flex-col overflow-y-auto"
            role="dialog"
            aria-label="Site menu"
          >
            {/* faint contour rings */}
            <svg className="pointer-events-none absolute -right-40 -top-40 h-[70rem] w-[70rem] opacity-[0.07]" viewBox="0 0 400 400" fill="none" stroke="currentColor" aria-hidden>
              {Array.from({ length: 14 }, (_, i) => (
                <ellipse key={i} cx="200" cy="200" rx={20 + i * 14} ry={14 + i * 11} transform={`rotate(${i * 6} 200 200)`} />
              ))}
            </svg>

            <div className="wrap relative flex flex-1 flex-col justify-center gap-10 pb-10 pt-28 lg:flex-row lg:items-end lg:justify-between">
              <nav aria-label="Menu" className="flex flex-col">
                {menuItems.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ y: 60, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <button
                      type="button"
                      onClick={() => go(item.id)}
                      className="menu-row group relative flex w-full items-baseline gap-5 border-b border-hair py-2 text-left sm:gap-8 sm:py-2.5"
                    >
                      <span className="mono w-7 text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <span className="display-md text-[clamp(2rem,5.2vw,4.5rem)] transition-all duration-500 group-hover:translate-x-4 group-hover:italic">
                        {item.label}
                      </span>
                      <span className="mono ml-auto hidden text-mute opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block">
                        {item.hint}
                      </span>
                    </button>
                  </motion.div>
                ))}
              </nav>

              <motion.aside
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.7, duration: 0.7 }}
                className="flex shrink-0 flex-col gap-6 lg:w-72"
              >
                <p className="deva text-5xl text-accent">परिचय</p>
                <p className="lede max-w-[18rem] !text-[1rem]">
                  Parichay means <em className="ital">“introduction”</em>. This is mine.
                </p>
                <div className="flex flex-col gap-1.5 text-sm">
                  <a href={`mailto:${contact.email}`} className="ulink w-fit">
                    {contact.email}
                  </a>
                  {contact.links
                    .filter((l) => ["github", "linkedin", "leetcode"].includes(l.key))
                    .map((l) => (
                      <a key={l.key} href={l.href} target="_blank" rel="noopener noreferrer" className="ulink w-fit text-mute">
                        {l.label} ↗
                      </a>
                    ))}
                </div>
              </motion.aside>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
