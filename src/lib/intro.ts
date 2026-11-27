"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny store telling the hero when the loader curtain has lifted, so hero
 * animations start on cue. If the loader was already shown this session the
 * snapshot is `true` from the start.
 */
const KEY = "parichay:intro-seen";
let ready = false;
const listeners = new Set<() => void>();

export function hasSeenIntro(): boolean {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return true;
  }
}

export function markIntroSeen() {
  try {
    sessionStorage.setItem(KEY, "1");
  } catch {
    /* storage unavailable */
  }
}

export function markIntroReady() {
  if (ready) return;
  ready = true;
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function useIntroReady(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => ready,
    () => false,
  );
}
