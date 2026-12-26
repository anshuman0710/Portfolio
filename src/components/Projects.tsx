"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { PROJECTS, ProjectCaseStudy } from "@/lib/data";
import { useMotionPreference } from "@/components/MotionProvider";

function GithubIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

interface TiltStageProps {
  project: ProjectCaseStudy;
  onSelect: (project: ProjectCaseStudy) => void;
  reversed?: boolean;
}

function ProjectShowcaseRow({ project, onSelect, reversed = false }: TiltStageProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { motionEnabled } = useMotionPreference();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!motionEnabled || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      setTilt({
        rotateX: (0.5 - y) * 6,
        rotateY: (x - 0.5) * 7,
      });
      cardRef.current.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      cardRef.current.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    },
    [motionEnabled]
  );

  const handleMouseLeave = useCallback(() => {
    setTilt({ rotateX: 0, rotateY: 0 });
  }, []);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="group grid grid-cols-1 items-center gap-8 border-t border-white/[0.11] py-16 lg:grid-cols-12 lg:gap-12 lg:py-24"
    >
      {/* Visual 3D Stage */}
      <div
        className={reversed ? "lg:order-2 lg:col-span-7" : "lg:col-span-7"}
        style={{ perspective: "1200px" }}
      >
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={() => onSelect(project)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelect(project);
            }
          }}
          aria-label={`Open ${project.title} details`}
          animate={
            motionEnabled
              ? { rotateX: tilt.rotateX, rotateY: tilt.rotateY }
              : undefined
          }
          transition={{ type: "spring", stiffness: 220, damping: 22, mass: 0.5 }}
          className="editorial-card relative cursor-pointer overflow-hidden rounded-[1.5rem] transition-colors duration-500 hover:border-[#D98564]/45"
        >
          {/* Ambient copper spotlight on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-copper-spotlight"
          />

          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101010]">
            <img
              src={project.image}
              alt={`${project.title} - ${project.headline}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-transparent to-transparent"
            />
            <span className="project-overlay-badge editorial-pill absolute left-5 top-5 rounded-full px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#EAE7E0]">
              {project.index} · {project.category}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Editorial Copy */}
      <div
        className={`flex flex-col justify-between ${
          reversed ? "lg:order-1 lg:col-span-5" : "lg:col-span-5"
        }`}
      >
        <div>
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.26em] text-[#D98564]">
            <span>{project.index}</span>
            <span className="h-[1px] w-6 bg-[#D98564]/60" />
            <span>{project.category}</span>
            {project.flagship && (
              <span className="rounded-full border border-[#D98564]/40 bg-[#D98564]/10 px-2.5 py-0.5 text-[9px] text-[#E6A082]">
                Flagship
              </span>
            )}
          </div>

          <h3 className="mt-4 font-serif text-[clamp(2.2rem,4.4vw,3.9rem)] font-light leading-[1.02] tracking-[-0.025em] text-[#EAE7E0]">
            {project.title} -{" "}
            <span className="italic text-[#A5A29D] transition-colors group-hover:text-[#EAE7E0]">
              {project.headline}
            </span>
          </h3>

          <p className="mt-5 max-w-xl text-sm font-light leading-relaxed text-[#A5A29D] sm:text-base">
            {project.summary}
          </p>
        </div>

        <div className="mt-7">
          {/* Stack labels */}
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/[0.11] bg-[#151515] px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#EAE7E0]/85 transition-colors group-hover:border-white/[0.2]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="group/btn inline-flex items-center gap-2 rounded-full bg-[#EAE7E0] px-5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#D98564]"
              >
                <span>Live Link</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={
                project.liveUrl
                  ? "inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A29D] transition-colors hover:text-[#D98564]"
                  : "group/btn inline-flex items-center gap-2 rounded-full bg-[#EAE7E0] px-5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#D98564]"
              }
            >
              <GithubIcon />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<ProjectCaseStudy | null>(null);

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="relative z-20 mx-auto max-w-7xl px-5 py-24 sm:px-10 sm:py-36 lg:px-14"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#D98564]">
            02 / Projects
          </p>
          <h2
            id="selected-work-heading"
            className="mt-4 font-serif text-[clamp(2.8rem,6.2vw,5.4rem)] font-light leading-[0.98] tracking-[-0.03em] text-[#EAE7E0]"
          >
            Ideas are a start.
            <br />
            This is the <span className="italic text-[#D98564]">work.</span>
          </h2>
        </div>

        <p className="max-w-sm text-sm font-light leading-relaxed text-[#A5A29D]">
          From real-time collaboration to intelligent applications, a selection
          of things I&apos;ve built.
        </p>
      </div>

      {/* Asymmetric Editorial Showcase */}
      <div className="mt-14">
        {PROJECTS.map((project, idx) => (
          <ProjectShowcaseRow
            key={project.id}
            project={project}
            onSelect={setSelected}
            reversed={idx === 2}
          />
        ))}
      </div>

      {/* Dedicated Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="case-study-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              key="case-study-panel"
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[1.75rem] border border-white/[0.14] bg-[#0D0D0E] shadow-[0_40px_140px_rgba(0,0,0,0.95)]"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close case study"
                className="editorial-pill sticky right-5 top-5 z-20 float-right mr-5 mt-5 flex h-10 w-10 items-center justify-center rounded-full text-[#EAE7E0] transition-colors hover:border-[#D98564] hover:text-[#D98564]"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Visual Header */}
              <div className="p-6 pb-0 sm:p-10 sm:pb-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#D98564]">
                  {selected.index} / {selected.category}
                </p>
                <h3
                  id="modal-title"
                  className="mt-3 font-serif text-4xl font-light leading-tight text-[#EAE7E0] sm:text-6xl"
                >
                  {selected.title}{" "}
                  <span className="italic text-[#A5A29D]">
                    - {selected.headline}
                  </span>
                </h3>
                <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-[#A5A29D]">
                  {selected.summary}
                </p>
              </div>

              {/* Embedded artwork */}
              <div className="mx-6 mt-8 overflow-hidden rounded-2xl border border-white/[0.1] sm:mx-10">
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#101010]">
                  <img
                    src={selected.image}
                    alt={selected.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Problem / Approach */}
              <div className="grid grid-cols-1 gap-8 p-6 sm:grid-cols-2 sm:p-10">
                <div className="border-t border-white/[0.1] pt-5">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#D98564]">
                    01 / Problem
                  </h4>
                  <p className="mt-3 text-sm font-light leading-relaxed text-[#EAE7E0]/90">
                    {selected.problem}
                  </p>
                </div>
                <div className="border-t border-white/[0.1] pt-5">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#D98564]">
                    02 / Approach
                  </h4>
                  <p className="mt-3 text-sm font-light leading-relaxed text-[#EAE7E0]/90">
                    {selected.approach}
                  </p>
                </div>
              </div>

              {/* Architecture & Features */}
              <div className="grid grid-cols-1 gap-8 px-6 pb-8 sm:grid-cols-2 sm:px-10">
                <div className="border-t border-white/[0.1] pt-5">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#A5A29D]">
                    Architecture
                  </h4>
                  <ul className="mt-4 space-y-2.5">
                    {selected.architecture.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-3 text-sm font-light leading-relaxed text-[#A5A29D]"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D98564]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-white/[0.1] pt-5">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#A5A29D]">
                    Key Features
                  </h4>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {selected.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full border border-white/[0.11] bg-[#151515] px-3 py-1.5 text-xs font-light text-[#EAE7E0]"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Stack & GitHub footer */}
              <div className="flex flex-col justify-between gap-5 border-t border-white/[0.1] bg-[#101011] px-6 py-6 sm:flex-row sm:items-center sm:px-10">
                <div className="flex flex-wrap gap-2">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/[0.1] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#A5A29D]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  {selected.liveUrl && (
                    <a
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/[0.18] px-5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#EAE7E0] transition-colors hover:border-[#D98564] hover:text-[#D98564]"
                    >
                      <span>Live Link</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}

                  <a
                    href={selected.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D98564] px-5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#EAE7E0]"
                  >
                    <GithubIcon />
                    <span>{selected.githubLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
