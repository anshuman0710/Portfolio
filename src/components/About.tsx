"use client";

import React from "react";
import { motion } from "framer-motion";
import { DISCIPLINES, SITE_CONFIG } from "@/lib/data";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="philosophy-heading"
      className="section-rule relative z-20 mx-auto max-w-7xl px-5 py-24 sm:px-10 sm:py-36 lg:px-14"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Editorial Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#D98564]">
            01 / The Person Behind The Code
          </p>
          <p className="mt-6 max-w-sm text-sm font-light leading-relaxed text-[#A5A29D]">
            {SITE_CONFIG.bio}
          </p>
          <div className="mt-8 inline-flex items-center gap-3 border-l border-[#D98564]/50 pl-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#EAE7E0]">
            <span>Third-Year · B.Tech IT</span>
            <span className="text-[#D98564]">·</span>
            <span>NIT Jalandhar</span>
          </div>
        </motion.div>

        {/* Right Serif Manifesto */}
        <div className="lg:col-span-8">
          <motion.h2
            id="philosophy-heading"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[clamp(2.5rem,5.4vw,4.9rem)] font-light leading-[1.03] tracking-[-0.025em] text-[#EAE7E0]"
          >
            Technology is the <span className="italic">medium.</span>
            <br />
            Problem solving is the{" "}
            <span className="italic text-[#D98564]">purpose.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-2xl text-base font-light leading-relaxed text-[#A5A29D] sm:text-lg"
          >
            I&apos;m a software engineering enthusiast who enjoys exploring how
            technology can solve real-world problems. From building real-time
            collaborative systems to experimenting with Generative AI, I enjoy
            working at the intersection of engineering, creativity and
            innovation.
          </motion.p>
        </div>
      </div>

      {/* Three Conceptual Disciplines */}
      <div className="mt-20 grid grid-cols-1 gap-0 border-t border-white/[0.11] md:grid-cols-3">
        {DISCIPLINES.map((item, idx) => (
          <motion.div
            key={item.index}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.7,
              delay: idx * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`group flex flex-col justify-between py-9 transition-colors hover:bg-[#101010]/70 md:px-7 ${
              idx !== 0 ? "border-t border-white/[0.11] md:border-l md:border-t-0" : "md:pl-0"
            }`}
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#D98564]">
                {item.index} / {item.title}
              </span>
              <h3 className="mt-4 font-serif text-3xl font-light text-[#EAE7E0] transition-colors group-hover:text-white">
                {item.title}
              </h3>
            </div>
            <p className="mt-5 text-sm font-light leading-relaxed text-[#A5A29D]">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
