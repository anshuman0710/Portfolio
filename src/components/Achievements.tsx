"use client";

import React from "react";
import { motion } from "framer-motion";
import { ACHIEVEMENTS } from "@/lib/data";

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="section-rule relative z-20 mx-auto max-w-7xl px-5 py-24 sm:px-10 sm:py-36 lg:px-14"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#D98564]">
            05 / Achievements
          </p>
          <h2
            id="achievements-heading"
            className="mt-4 font-serif text-[clamp(2.6rem,5vw,4.5rem)] font-light leading-[1.0] tracking-[-0.03em] text-[#EAE7E0]"
          >
            Progress worth{" "}
            <span className="italic text-[#D98564]">remembering.</span>
          </h2>
          <p className="mt-5 max-w-xs text-sm font-light leading-relaxed text-[#A5A29D]">
            National hackathons and competitive entrance examination
            achievements.
          </p>
        </div>

        {/* Numbered Editorial Ledger */}
        <div className="border-t border-white/[0.12] lg:col-span-8">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group grid grid-cols-12 items-baseline gap-4 border-b border-white/[0.11] py-7 transition-colors hover:bg-[#101010]/60 sm:px-4"
            >
              <span className="col-span-2 font-serif text-3xl font-light text-[#D98564]/80 sm:col-span-1">
                {item.index}
              </span>

              <div className="col-span-10 sm:col-span-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#A5A29D]">
                  {item.tag}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-light text-[#EAE7E0] transition-colors group-hover:text-white sm:text-3xl">
                  {item.title}
                </h3>
              </div>

              <p className="col-span-12 pl-0 text-sm font-light leading-relaxed text-[#A5A29D] sm:col-span-7 sm:pl-4">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
