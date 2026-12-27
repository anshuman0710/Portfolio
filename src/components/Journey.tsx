"use client";

import React from "react";
import { motion } from "framer-motion";
import { JOURNEY_TIMELINE } from "@/lib/data";
import { useMotionPreference } from "@/components/MotionProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Journey() {
  const { motionEnabled } = useMotionPreference();

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="ds-section bg-canvas"
    >
      <div className="ds-container">
        <div className="ds-grid-split">
          <div className="lg:col-span-4">
            <p className="ds-eyebrow">07 / Journey</p>
            <h2 id="journey-heading" className="ds-heading mt-4">
              Path so far
            </h2>
            <p className="mt-4 max-w-narrow font-sans text-body text-ink-secondary">
              Steady progression from computer science foundations to shipped
              real-time and AI systems
            </p>
          </div>

          <ol className="relative space-y-8 lg:col-span-8">
            {/* Clean centered vertical rail */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-[5px] top-2 w-px bg-hairline"
            />

            {JOURNEY_TIMELINE.map((entry, idx) => (
              <motion.li
                key={entry.year}
                initial={motionEnabled ? { opacity: 0, y: 10 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE }}
                className="relative flex items-start gap-6"
              >
                <span
                  aria-hidden="true"
                  className={`relative z-10 mt-2 h-[11px] w-[11px] shrink-0 rounded-full ${
                    entry.year === "NEXT"
                      ? "border border-accent bg-canvas"
                      : "bg-accent"
                  }`}
                />

                <div className="flex-1 border-b border-hairline pb-8 last:border-b-0 last:pb-0">
                  <p className="ds-eyebrow tabular-nums">
                    {entry.year === "NEXT" ? "Next" : entry.year}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-normal tracking-[-0.015em] text-ink sm:text-3xl">
                    {entry.title}
                  </h3>
                  <p className="mt-2 max-w-reading font-sans text-body text-ink-secondary">
                    {entry.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
