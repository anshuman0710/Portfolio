"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/lib/data";
import { useMotionPreference } from "@/components/MotionProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Education() {
  const { motionEnabled } = useMotionPreference();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="ds-section bg-canvas-subtle"
    >
      <div className="ds-container">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="ds-eyebrow">04 / Education</p>
            <h2 id="education-heading" className="ds-heading mt-4">
              Academic foundation
            </h2>
          </div>
          <p className="ds-meta">{EDUCATION.period}</p>
        </div>

        <motion.div
          initial={motionEnabled ? { opacity: 0, y: 12 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="ds-card mt-10 grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-tag border border-hairline bg-raised px-3 py-1 font-mono text-xs text-ink-secondary">
              <GraduationCap className="h-4 w-4 text-accent" strokeWidth={1.6} />
              <span>{EDUCATION.status}</span>
            </div>

            <h3 className="mt-5 font-serif text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-ink sm:text-4xl">
              {EDUCATION.institution}
            </h3>

            <p className="mt-3 font-sans text-body text-ink-secondary">
              {EDUCATION.degree} in{" "}
              <span className="font-medium text-ink">{EDUCATION.branch}</span>
              {" · "}
              {EDUCATION.location}
            </p>

            <div className="mt-8 border-t border-hairline pt-6">
              <p className="ds-meta mb-4">Core coursework</p>
              <div className="flex flex-wrap gap-2">
                {EDUCATION.coursework.map((course) => (
                  <span key={course} className="ds-tag">
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between border-t border-hairline pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div>
              <p className="ds-meta">Academic period</p>
              <p className="mt-2 font-mono text-sm text-ink tabular-nums">
                {EDUCATION.period}
              </p>
            </div>

            <div className="mt-8 lg:mt-0">
              <p className="ds-eyebrow">Cumulative GPA</p>
              <p className="mt-2 font-mono text-figure-stat font-medium text-ink tabular-nums">
                {EDUCATION.cgpa}
                <span className="ml-1.5 text-base font-normal text-ink-muted">
                  / 10
                </span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
