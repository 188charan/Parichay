import type Lenis from "lenis";

/**
 * Tiny shared holder for the active Lenis instance so non-provider components
 * (menu, nav, buttons) can trigger smooth scroll-to / lock scroll without prop
 * drilling. Falls back to native scrolling when Lenis isn't active.
 */
let instance: Lenis | null = null;

export function setLenis(l: Lenis | null) {
  instance = l;
}

export function getLenis() {
  return instance;
}

export function scrollToId(id: string, offset = 0) {
  const el = document.getElementById(id);
  if (!el) return;

  if (instance) {
    instance.scrollTo(el, { offset, duration: 1.4 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function lockScroll(lock: boolean) {
  if (instance) {
    if (lock) instance.stop();
    else instance.start();
  } else {
    document.documentElement.style.overflow = lock ? "hidden" : "";
  }
}
