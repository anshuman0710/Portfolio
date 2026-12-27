"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { m } from "framer-motion";
import { SKILL_CATEGORIES } from "@/lib/data";
import { useMotionPreference } from "@/components/MotionProvider";
import { useTheme } from "@/components/ThemeProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

const TechNetwork3D = dynamic(() => import("@/components/TechNetwork3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center font-mono text-xs text-ink-muted">
      Loading network...
    </div>
  ),
});

export function Skills() {
  const [activeId, setActiveId] = useState<string>(SKILL_CATEGORIES[0].id);
  const [mountNetwork, setMountNetwork] = useState(false);
  const networkWrapperRef = useRef<HTMLDivElement | null>(null);
  const { motionEnabled } = useMotionPreference();
  const { theme } = useTheme();

  // Only download & initialize the 3D tech network once the section nears the viewport
  useEffect(() => {
    const el = networkWrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setMountNetwork(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMountNetwork(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px", threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeCategory =
    SKILL_CATEGORIES.find((c) => c.id === activeId) ?? SKILL_CATEGORIES[0];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="ds-section bg-canvas-subtle"
    >
      <div className="ds-container">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="ds-eyebrow">06 / Technologies</p>
            <h2 id="skills-heading" className="ds-heading mt-4">
              Tools of my trade
            </h2>
          </div>

          <p className="max-w-narrow font-sans text-body text-ink-secondary">
            Select any node or domain to inspect the languages, frameworks, and
            systems behind my projects
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Interactive 3D Ecosystem (lazy-mounted on scroll) */}
          <div
            ref={networkWrapperRef}
            className="ds-card relative h-[320px] overflow-hidden sm:h-[400px] lg:col-span-6"
          >
            {mountNetwork ? (
              <TechNetwork3D
                activeId={activeId}
                onSelect={setActiveId}
                motionEnabled={motionEnabled}
                theme={theme}
              />
            ) : (
              <div className="flex h-full items-center justify-center font-mono text-xs text-ink-muted">
                Interactive network ready on scroll
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-center justify-between font-mono text-xs text-ink-muted">
              <span>Interactive network</span>
              <span className="text-accent">{activeCategory.label}</span>
            </div>
          </div>

          {/* Domain Selector + Active Stack Card */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            <div
              role="tablist"
              aria-label="Technology domains"
              className="flex flex-wrap gap-2"
            >
              {SKILL_CATEGORIES.map((category) => {
                const isActive = category.id === activeId;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(category.id)}
                    className={`h-9 rounded-control border px-3.5 font-sans text-[13px] font-medium transition-colors duration-fast ease-editorial ${
                      isActive
                        ? "border-accent bg-accent text-accent-ink"
                        : "border-hairline bg-surface text-ink-secondary hover:border-hairline-strong hover:text-ink"
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <m.div
              key={activeCategory.id}
              initial={motionEnabled ? { opacity: 0, y: 8 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="ds-card flex-1 p-6 sm:p-8"
            >
              <p className="ds-eyebrow">{activeCategory.short}</p>
              <h3 className="mt-2 font-serif text-3xl font-normal tracking-[-0.02em] text-ink">
                {activeCategory.label}
              </h3>
              <p className="mt-3 max-w-reading font-sans text-body text-ink-secondary">
                {activeCategory.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-hairline pt-6">
                {activeCategory.items.map((skill) => (
                  <span key={skill} className="ds-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}
