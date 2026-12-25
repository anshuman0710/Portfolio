"use client";

import React from "react";
import { motion } from "framer-motion";
import { EXPERIENCE_ITEMS } from "@/lib/data";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-rule relative z-20 mx-auto max-w-7xl px-5 py-24 sm:px-10 sm:py-36 lg:px-14"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#D98564]">
            03 / Professional Experience
          </p>
          <h2
            id="experience-heading"
            className="mt-4 font-serif text-[clamp(2.8rem,5.4vw,4.8rem)] font-light leading-[1.0] tracking-[-0.03em] text-[#EAE7E0]"
          >
            Learning by <span className="italic text-[#D98564]">building.</span>
          </h2>
          <p className="mt-5 max-w-sm text-sm font-light leading-relaxed text-[#A5A29D]">
            Applying computer science fundamentals inside production backend
            systems, scraping pipelines, and campus developer communities.
          </p>
        </div>

        {/* Timeline Entries */}
        <div className="space-y-8 border-l border-white/[0.14] pl-8 sm:pl-12 lg:col-span-7">
          {EXPERIENCE_ITEMS.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.8,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              {/* Copper timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[37.5px] top-8 h-2.5 w-2.5 rounded-full bg-[#D98564] shadow-[0_0_16px_rgba(217,133,100,0.85)] sm:-left-[53.5px]"
              />

              <div className="editorial-card rounded-3xl p-7 sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#D98564]">
                    {entry.tag} · {entry.period}
                  </p>
                  <span className="rounded-full border border-white/[0.12] bg-[#151515] px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#EAE7E0]">
                    {entry.badge}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-4xl font-light tracking-[-0.02em] text-[#EAE7E0] sm:text-5xl">
                  {entry.company}
                </h3>
                <p className="mt-1 font-serif text-xl italic text-[#A5A29D]">
                  {entry.role}
                </p>

                <p className="mt-5 text-sm font-light leading-relaxed text-[#EAE7E0]/90 sm:text-base">
                  {entry.summary}
                </p>

                <ul className="mt-6 space-y-3 border-t border-white/[0.1] pt-6">
                  {entry.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm font-light leading-relaxed text-[#A5A29D]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D98564]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.1] pt-6">
                  {entry.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/[0.12] bg-[#151515] px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#EAE7E0]/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
