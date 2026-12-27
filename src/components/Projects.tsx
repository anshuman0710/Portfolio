"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { PROJECTS, ProjectCaseStudy } from "@/lib/data";
import { useMotionPreference } from "@/components/MotionProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

interface ProjectRowProps {
  project: ProjectCaseStudy;
  onSelect: (project: ProjectCaseStudy, trigger: HTMLElement | null) => void;
  reversed?: boolean;
}

function ProjectRow({ project, onSelect, reversed = false }: ProjectRowProps) {
  const { motionEnabled } = useMotionPreference();

  return (
    <m.article
      initial={motionEnabled ? { opacity: 0, y: 14 } : false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.48, ease: EASE }}
      className="group grid grid-cols-1 items-center gap-8 border-t border-hairline py-12 lg:grid-cols-12 lg:gap-12 lg:py-16"
    >
      {/* Visual Stage - real screenshots for CodeSync & Kairo, abstract art for CineMind */}
      <div className={reversed ? "lg:order-2 lg:col-span-7" : "lg:col-span-7"}>
        <button
          type="button"
          onClick={(e) => onSelect(project, e.currentTarget)}
          aria-label={`Inspect ${project.title} case study`}
          className="ds-card block w-full overflow-hidden p-2 text-left"
        >
          <div className="ds-media-frame relative aspect-[16/10] w-full">
            {project.image && (
              <Image
                src={project.image}
                alt={`${project.title} - ${project.headline}`}
                fill
                loading="lazy"
                quality={82}
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 90vw, 56vw"
                className={`object-cover transition-transform duration-base ease-editorial group-hover:scale-[1.02] ${
                  project.id === "cinemind" ? "object-center" : "object-top"
                }`}
              />
            )}
          </div>
        </button>
      </div>

      {/* Editorial Copy */}
      <div
        className={`flex flex-col ${reversed ? "lg:order-1 lg:col-span-5" : "lg:col-span-5"
          }`}
      >
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-accent">
          <span className="tabular-nums">{project.index}</span>
          <span className="text-ink-muted" aria-hidden="true">
            /
          </span>
          <span className="text-ink-muted">{project.category.toLowerCase()}</span>
        </div>

        <h3 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.06] tracking-[-0.025em] text-ink">
          {project.title}
        </h3>
        <p className="mt-1.5 font-sans text-base font-medium text-ink-secondary">
          {project.headline.replace(/\.$/, "")}
        </p>

        <p className="mt-4 max-w-reading font-sans text-body text-ink-secondary">
          {project.summary}
        </p>

        {/* Quiet Monospace Tech Stack */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span key={tech} className="ds-tag">
              {tech}
            </span>
          ))}
        </div>

        {/* Clear Actions */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="ds-btn-primary"
            >
              <span>Live Link</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </a>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className={project.liveUrl ? "ds-btn-secondary" : "ds-btn-primary"}
          >
            <GithubIcon className="h-4 w-4" />
            <span>GitHub</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
          </a>

          <button
            type="button"
            onClick={(e) => onSelect(project, e.currentTarget)}
            className="ds-btn-ghost ds-link ml-1"
          >
            Details
          </button>
        </div>
      </div>
    </m.article>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<ProjectCaseStudy | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const { motionEnabled } = useMotionPreference();

  const handleOpen = (project: ProjectCaseStudy, trigger: HTMLElement | null) => {
    triggerRef.current = trigger;
    setSelected(project);
  };

  const handleClose = () => {
    setSelected(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  // Focus trap, Escape handling, and body scroll lock for the modal
  useEffect(() => {
    if (!selected) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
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
      aria-labelledby="projects-heading"
      className="ds-section bg-canvas"
    >
      <div className="ds-container">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="ds-eyebrow">02 / Projects</p>
            <h2 id="projects-heading" className="ds-heading mt-4">
              Selected engineering work
            </h2>
          </div>
          <p className="max-w-narrow font-sans text-body text-ink-secondary">
            Real-time collaboration platforms, retrieval-augmented AI systems,
            and machine learning applications
          </p>
        </div>

        <div className="mt-10">
          {PROJECTS.map((project, idx) => (
            <ProjectRow
              key={project.id}
              project={project}
              onSelect={handleOpen}
              reversed={idx === 1}
            />
          ))}
        </div>
      </div>

      {/* Accessible Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <m.div
            key="case-study-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE }}
            onClick={handleClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
          >
            <m.div
              ref={modalRef}
              key="case-study-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={motionEnabled ? { opacity: 0, y: 12, scale: 0.985 } : false}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={motionEnabled ? { opacity: 0, y: 8, scale: 0.99 } : undefined}
              transition={{ duration: 0.24, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-panel border border-hairline-strong bg-surface shadow-[var(--shadow-floating)]"
            >
              {/* Clean Flex Header (never overlaps title on mobile) */}
              <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-hairline bg-surface/95 px-6 py-5 backdrop-blur-sm sm:px-8">
                <div>
                  <p className="ds-eyebrow">
                    {selected.index} / {selected.category.toLowerCase()}
                  </p>
                  <h3
                    id="modal-project-title"
                    className="mt-1 font-serif text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl"
                  >
                    {selected.title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={handleClose}
                  aria-label="Close case study"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control border border-hairline bg-raised text-ink transition-colors duration-fast ease-editorial hover:border-hairline-strong hover:text-accent"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <p className="max-w-reading font-sans text-body-lg text-ink-secondary">
                  {selected.summary}
                </p>

                {/* Embedded Screenshot / Artwork */}
                <div className="ds-media-frame relative mt-6 aspect-[16/10] w-full">
                  {selected.image && (
                    <Image
                      src={selected.image}
                      alt={`${selected.title} - ${selected.headline}`}
                      fill
                      quality={82}
                      sizes="(max-width: 640px) 92vw, 860px"
                      className={`object-cover ${
                        selected.id === "cinemind" ? "object-center" : "object-top"
                      }`}
                    />
                  )}
                </div>

                {/* Problem / Approach */}
                <div className="mt-8 grid grid-cols-1 gap-8 border-t border-hairline pt-6 sm:grid-cols-2">
                  <div>
                    <h4 className="ds-eyebrow">Problem</h4>
                    <p className="mt-2.5 font-sans text-body text-ink-secondary">
                      {selected.problem}
                    </p>
                  </div>
                  <div>
                    <h4 className="ds-eyebrow">Approach</h4>
                    <p className="mt-2.5 font-sans text-body text-ink-secondary">
                      {selected.approach}
                    </p>
                  </div>
                </div>

                {/* Architecture & Key Features */}
                <div className="mt-8 grid grid-cols-1 gap-8 border-t border-hairline pt-6 sm:grid-cols-2">
                  <div>
                    <h4 className="ds-meta">Architecture</h4>
                    <ul className="mt-3 space-y-2.5">
                      {selected.architecture.map((line) => (
                        <li
                          key={line}
                          className="flex items-start gap-3 font-sans text-body text-ink-secondary"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="ds-meta">Key features</h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selected.features.map((feature) => (
                        <span key={feature} className="ds-tag">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex flex-col justify-between gap-4 border-t border-hairline bg-canvas-subtle px-6 py-5 sm:flex-row sm:items-center sm:px-8">
                <div className="flex flex-wrap gap-2">
                  {selected.stack.map((tech) => (
                    <span key={tech} className="ds-tag">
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
                      className="ds-btn-secondary"
                    >
                      <span>Live Link</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                    </a>
                  )}
                  <a
                    href={selected.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ds-btn-primary"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                  </a>
                </div>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
