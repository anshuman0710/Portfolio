"use client";

import React from "react";
import { motion } from "framer-motion";
import { EXPERIENCE_ITEMS } from "@/lib/data";
import { useMotionPreference } from "@/components/MotionProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Experience() {
  const { motionEnabled } = useMotionPreference();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="ds-section bg-canvas"
    >
      <div className="ds-container">
        <div className="ds-grid-split">
          <div className="lg:col-span-4">
            <p className="ds-eyebrow">03 / Experience</p>
            <h2 id="experience-heading" className="ds-heading mt-4">
              Where I have built
            </h2>
            <p className="mt-4 max-w-narrow font-sans text-body text-ink-secondary">
              Applying computer science fundamentals across production backend
              APIs, data pipelines, and campus developer communities
            </p>
          </div>

          <div className="space-y-6 lg:col-span-8">
            {EXPERIENCE_ITEMS.map((entry, idx) => (
              <motion.article
                key={entry.id}
                initial={motionEnabled ? { opacity: 0, y: 12 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.44, delay: idx * 0.06, ease: EASE }}
                className="ds-card p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="ds-meta text-accent">{entry.period}</span>
                  <span className="ds-tag">{entry.badge}</span>
                </div>

                <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-serif text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl">
                    {entry.company}
                  </h3>
                  <p className="font-sans text-caption font-medium text-ink-secondary">
                    {entry.role}
                  </p>
                </div>

                <p className="mt-4 max-w-reading font-sans text-body text-ink-secondary">
                  {entry.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-hairline pt-5">
                  {entry.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 font-sans text-body text-ink-secondary"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-hairline pt-5">
                  {entry.stack.map((tech) => (
                    <span key={tech} className="ds-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
