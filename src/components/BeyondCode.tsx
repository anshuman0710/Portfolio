"use client";

import React from "react";
import { motion } from "framer-motion";
import { BEYOND_CODE } from "@/lib/data";

export function BeyondCode() {
  return (
    <section
      aria-labelledby="beyond-heading"
      className="section-rule relative z-20 bg-[#101010] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.11] pb-12 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#D98564]">
              Editorial Interlude · Beyond Code
            </p>
            <h2
              id="beyond-heading"
              className="mt-4 font-serif text-[clamp(2.8rem,5.6vw,4.9rem)] font-light leading-[0.99] tracking-[-0.03em] text-[#EAE7E0]"
            >
              Always <span className="italic">learning.</span>
              <br />
              Always <span className="italic text-[#D98564]">building.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm font-light leading-relaxed text-[#A5A29D]">
            An engineer&apos;s mind. A creator&apos;s curiosity. A journey still
            evolving.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {BEYOND_CODE.map((item, idx) => (
            <motion.div
              key={item.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between border-t border-white/[0.1] pt-5"
            >
              <div>
                <span className="font-mono text-[10px] tracking-[0.24em] text-[#D98564]">
                  {item.index}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-light text-[#EAE7E0]">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 text-xs font-light leading-relaxed text-[#A5A29D]">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
