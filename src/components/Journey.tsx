"use client";

import React from "react";
import { motion } from "framer-motion";
import { JOURNEY_TIMELINE } from "@/lib/data";

export function Journey() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="section-rule relative z-20 mx-auto max-w-7xl px-5 py-24 sm:px-10 sm:py-36 lg:px-14"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#D98564]">
            07 / Still Becoming
          </p>
          <h2
            id="journey-heading"
            className="mt-4 font-serif text-[clamp(2.8rem,5.6vw,4.9rem)] font-light leading-[0.99] tracking-[-0.03em] text-[#EAE7E0]"
          >
            Started with <span className="italic">code.</span>
            <br />
            Kept asking <span className="italic text-[#D98564]">why.</span>
          </h2>
        </div>

        {/* Vertical Timeline */}
        <div className="relative space-y-10 border-l border-white/[0.14] pl-8 sm:pl-12 lg:col-span-7">
          {JOURNEY_TIMELINE.map((entry, idx) => (
            <motion.div
              key={entry.year}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className={`absolute -left-[37.5px] top-3 h-2.5 w-2.5 rounded-full sm:-left-[53.5px] ${
                  entry.year === "NEXT"
                    ? "border border-[#D98564] bg-[#080808]"
                    : "bg-[#D98564] shadow-[0_0_12px_rgba(217,133,100,0.6)]"
                }`}
              />

              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#D98564]">
                {entry.year}
              </p>
              <h3 className="mt-2 font-serif text-3xl font-light text-[#EAE7E0] sm:text-4xl">
                {entry.title}
              </h3>
              <p className="mt-2.5 max-w-lg text-sm font-light leading-relaxed text-[#A5A29D] sm:text-base">
                {entry.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
