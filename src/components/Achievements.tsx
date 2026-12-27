"use client";

import React from "react";
import { motion } from "framer-motion";
import { ACHIEVEMENTS } from "@/lib/data";
import { useMotionPreference } from "@/components/MotionProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Achievements() {
  const { motionEnabled } = useMotionPreference();

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="ds-section bg-canvas"
    >
      <div className="ds-container">
        <div className="ds-grid-split">
          <div className="lg:col-span-4">
            <p className="ds-eyebrow">05 / Achievements</p>
            <h2 id="achievements-heading" className="ds-heading mt-4">
              Selected milestones
            </h2>
            <p className="mt-4 max-w-narrow font-sans text-body text-ink-secondary">
              National hackathons and competitive entrance examinations
            </p>
          </div>

          <div className="border-t border-hairline lg:col-span-8">
            {ACHIEVEMENTS.map((item, idx) => (
              <motion.div
                key={item.index}
                initial={motionEnabled ? { opacity: 0, y: 10 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE }}
                className="grid grid-cols-12 items-baseline gap-4 border-b border-hairline py-6 transition-colors duration-fast ease-editorial hover:bg-canvas-subtle/60 sm:px-4"
              >
                <span className="col-span-2 font-mono text-sm font-medium text-accent tabular-nums sm:col-span-1">
                  {item.index}
                </span>

                <div className="col-span-10 sm:col-span-4">
                  <p className="ds-meta">{item.tag.toLowerCase()}</p>
                  <h3 className="mt-1 font-serif text-2xl font-normal tracking-[-0.015em] text-ink">
                    {item.title}
                  </h3>
                </div>

                <p className="col-span-12 font-sans text-body text-ink-secondary sm:col-span-7 sm:pl-4">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
