"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/lib/data";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="section-rule relative z-20 bg-[#0D0D0D] py-24 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#D98564]">
              04 / The Academic Journey
            </p>
            <h2
              id="education-heading"
              className="mt-4 font-serif text-[clamp(2.6rem,5.6vw,4.9rem)] font-light leading-[1.0] tracking-[-0.03em] text-[#EAE7E0]"
            >
              Grounded in <span className="italic">fundamentals.</span>
              <br />
              Driven by <span className="italic text-[#D98564]">curiosity.</span>
            </h2>
          </div>

          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#A5A29D]">
            {EDUCATION.period}
          </p>
        </div>

        {/* Depth-layered Editorial Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-14"
        >
          {/* Subtle offset architectural backplate for 3D depth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 -right-2 hidden h-full w-full rounded-[1.75rem] border border-[#D98564]/20 sm:block"
          />

          <div className="editorial-card relative grid grid-cols-1 gap-10 rounded-[1.75rem] p-7 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.12] bg-[#151515] px-3.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#D98564]">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>{EDUCATION.status}</span>
              </div>

              <h3 className="mt-6 font-serif text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.05] text-[#EAE7E0]">
                {EDUCATION.institution}
              </h3>

              <p className="mt-3 text-base font-light text-[#A5A29D] sm:text-lg">
                {EDUCATION.degree} in{" "}
                <span className="text-[#EAE7E0]">{EDUCATION.branch}</span>{" "}
                <span className="text-[#A5A29D]">· {EDUCATION.location}</span>
              </p>

              <div className="mt-8 border-t border-white/[0.1] pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A5A29D]">
                  Core Academic Foundations
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {EDUCATION.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-full border border-white/[0.1] bg-[#151515] px-3.5 py-1.5 text-xs font-light text-[#EAE7E0]/90"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right CGPA Highlight */}
            <div className="flex flex-col justify-between border-t border-white/[0.1] pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#A5A29D]">
                  Academic Period
                </p>
                <p className="mt-2 font-mono text-sm text-[#EAE7E0]">
                  {EDUCATION.period}
                </p>
              </div>

              <div className="mt-8 lg:mt-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#D98564]">
                  Cumulative GPA
                </p>
                <p className="mt-2 font-serif text-[clamp(3.6rem,6vw,5.4rem)] font-light leading-none tracking-[-0.03em] text-[#EAE7E0] tabular-nums">
                  {EDUCATION.cgpa}
                  <span className="ml-1 font-mono text-xs text-[#A5A29D]">
                    / 10
                  </span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
