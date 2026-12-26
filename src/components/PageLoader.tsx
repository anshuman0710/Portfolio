"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Non-blocking top arrival hairline loader.
 * Zero LCP delay - hero renders immediately while giving a refined entrance pulse.
 */
export function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 950);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="top-loader-rail"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeOut" } }}
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[2px] overflow-hidden"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full origin-left bg-[#D98564]"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
