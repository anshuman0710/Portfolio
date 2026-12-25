"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/lib/data";
import { useMotionPreference } from "@/components/MotionProvider";
import { useTheme } from "@/components/ThemeProvider";

const TechNetwork3D = dynamic(() => import("@/components/TechNetwork3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center font-mono text-[10px] uppercase tracking-[0.24em] text-[#A5A29D]">
      Initializing 3D Ecosystem...
    </div>
  ),
});

export function Skills() {
  const [activeId, setActiveId] = useState<string>(SKILL_CATEGORIES[0].id);
  const { motionEnabled } = useMotionPreference();
  const { theme } = useTheme();

  const activeCategory =
    SKILL_CATEGORIES.find((c) => c.id === activeId) ?? SKILL_CATEGORIES[0];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-rule relative z-20 bg-[#0C0C0D] py-24 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#D98564]">
              06 / Technologies
            </p>
            <h2
              id="skills-heading"
              className="mt-4 font-serif text-[clamp(2.8rem,5.8vw,5rem)] font-light leading-[0.98] tracking-[-0.03em] text-[#EAE7E0]"
            >
              Tools of my <span className="italic text-[#D98564]">trade.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm font-light leading-relaxed text-[#A5A29D]">
            Technologies I use to turn ideas into working products. Select a
            node or category to inspect the stack.
          </p>
        </div>

        {/* 3D Interactive Constellation + Category Inspector */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive 3D Ecosystem */}
          <div className="editorial-card relative h-[340px] overflow-hidden rounded-[1.75rem] sm:h-[420px] lg:col-span-6">
            <TechNetwork3D
              activeId={activeId}
              onSelect={setActiveId}
              motionEnabled={motionEnabled}
              theme={theme}
            />
            <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#A5A29D]">
              <span>Interactive 3D Network</span>
              <span className="text-[#D98564]">{activeCategory.label}</span>
            </div>
          </div>

          {/* Right Editorial Selector & Active Stack Detail */}
          <div className="flex flex-col justify-between lg:col-span-6">
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2">
              {SKILL_CATEGORIES.map((category) => {
                const isActive = category.id === activeId;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveId(category.id)}
                    className={`rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-all ${
                      isActive
                        ? "border-[#D98564] bg-[#D98564] text-[#080808]"
                        : "border-white/[0.12] bg-[#141414] text-[#A5A29D] hover:border-white/[0.28] hover:text-[#EAE7E0]"
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            {/* Active Category Panel */}
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="editorial-card mt-6 flex-1 rounded-3xl p-7 sm:p-9"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#D98564]">
                {activeCategory.short} · Selected Domain
              </p>
              <h3 className="mt-3 font-serif text-3xl font-light text-[#EAE7E0] sm:text-4xl">
                {activeCategory.label}
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-[#A5A29D]">
                {activeCategory.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5 border-t border-white/[0.1] pt-6">
                {activeCategory.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/[0.14] bg-[#1A1A1B] px-4 py-2 text-xs font-light tracking-wide text-[#EAE7E0]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
