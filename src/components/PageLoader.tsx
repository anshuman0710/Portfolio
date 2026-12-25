"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/lib/data";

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
    }, 900);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="editorial-loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -14,
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          aria-hidden="true"
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#080808] px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-5 text-center"
          >
            <p className="font-serif text-4xl font-light tracking-[-0.025em] text-[#EAE7E0] sm:text-5xl">
              {SITE_CONFIG.firstName}{" "}
              <span className="italic text-[#D98564]">
                {SITE_CONFIG.lastName}
              </span>
            </p>

            <div className="relative h-[1.5px] w-44 overflow-hidden rounded-full bg-white/[0.12]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-[#D98564]"
              />
            </div>

            <span className="font-mono text-[9.5px] uppercase tracking-[0.26em] text-[#A5A29D]">
              Loading Portfolio
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
