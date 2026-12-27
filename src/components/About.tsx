"use client";

import React from "react";
import { motion } from "framer-motion";
import { DISCIPLINES, SITE_CONFIG } from "@/lib/data";
import { useMotionPreference } from "@/components/MotionProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

export function About() {
  const { motionEnabled } = useMotionPreference();

  const reveal = (delay = 0) =>
    motionEnabled
      ? {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.25 },
          transition: { duration: 0.45, delay, ease: EASE },
        }
      : {};

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="ds-section bg-canvas"
    >
      <div className="ds-container">
        <div className="ds-grid-split">
          {/* Left Column: Eyebrow & Identity Metadata */}
          <motion.div {...reveal(0)} className="lg:col-span-4">
            <p className="ds-eyebrow">01 / About</p>
            <dl className="mt-6 space-y-3 border-t border-hairline pt-5 font-mono text-xs">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-ink-muted">Status</dt>
                <dd className="text-ink">3rd year undergraduate</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-ink-muted">Institution</dt>
                <dd className="text-ink">NIT Jalandhar</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-ink-muted">Location</dt>
                <dd className="text-ink">{SITE_CONFIG.location}</dd>
              </div>
            </dl>
          </motion.div>

          {/* Right Column: Clear Editorial Statement (said once, no duplication) */}
          <div className="lg:col-span-8">
            <motion.h2
              id="about-heading"
              {...reveal(0.05)}
              className="ds-heading max-w-[18ch]"
            >
              Building backend systems and AI tools that stay dependable under load
            </motion.h2>

            <motion.p
              {...reveal(0.1)}
              className="mt-6 max-w-reading font-sans text-body-lg text-ink-secondary"
            >
              {SITE_CONFIG.bio}
            </motion.p>
          </div>
        </div>

        {/* Three Disciplines Row */}
        <div className="mt-16 grid grid-cols-1 border-t border-hairline md:grid-cols-3">
          {DISCIPLINES.map((item, idx) => (
            <motion.div
              key={item.index}
              {...reveal(0.06 * idx)}
              className={`flex flex-col justify-between py-8 md:px-6 ${
                idx === 0
                  ? "md:pl-0"
                  : "border-t border-hairline md:border-l md:border-t-0"
              } ${idx === DISCIPLINES.length - 1 ? "md:pr-0" : ""}`}
            >
              <div>
                <span className="ds-meta text-accent">{item.index}</span>
                <h3 className="ds-subheading mt-3">{item.title}</h3>
              </div>
              <p className="mt-3 font-sans text-body text-ink-secondary">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
