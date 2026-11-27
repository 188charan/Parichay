"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

/**
 * Route-enter curtain. Skipped on the very first load (the loader owns that);
 * on every later navigation an ember panel wipes upward to reveal the page.
 */
let navigations = 0;

export default function Template({ children }: { children: React.ReactNode }) {
  const [show] = useState(() => navigations > 0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    navigations += 1;
  }, []);

  return (
    <>
      {show && !gone && (
        <motion.div
          data-chrome
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[350] bg-ember"
          initial={{ y: "0%" }}
          animate={{ y: "-101%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
          onAnimationComplete={() => setGone(true)}
        />
      )}
      {children}
    </>
  );
}
