"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { m } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { useMotionPreference } from "@/components/MotionProvider";
import { useTheme } from "@/components/ThemeProvider";

const HeroScene = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
});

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

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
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
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { motionEnabled } = useMotionPreference();
  const { theme } = useTheme();
  const [mountScene, setMountScene] = useState(false);

  // Defer WebGL initialization until after initial paint & idle so it never blocks LCP or TBT
  useEffect(() => {
    if (!motionEnabled) return;

    let triggered = false;
    let idleId: number | null = null;
    let timerId: number | null = null;

    const trigger = () => {
      if (triggered) return;
      triggered = true;
      setMountScene(true);
      window.removeEventListener("pointermove", trigger);
      window.removeEventListener("scroll", trigger);
      window.removeEventListener("touchstart", trigger);
    };

    const scheduleIdle = () => {
      const win = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (typeof win.requestIdleCallback === "function") {
        idleId = win.requestIdleCallback(trigger, { timeout: 2800 });
      } else {
        timerId = window.setTimeout(trigger, 1400);
      }
    };

    window.addEventListener("pointermove", trigger, { passive: true, once: true });
    window.addEventListener("scroll", trigger, { passive: true, once: true });
    window.addEventListener("touchstart", trigger, { passive: true, once: true });

    if (document.readyState === "complete") {
      timerId = window.setTimeout(scheduleIdle, 1800);
    } else {
      window.addEventListener(
        "load",
        () => {
          timerId = window.setTimeout(scheduleIdle, 1800);
        },
        { once: true }
      );
    }

    return () => {
      window.removeEventListener("pointermove", trigger);
      window.removeEventListener("scroll", trigger);
      window.removeEventListener("touchstart", trigger);
      if (timerId !== null) window.clearTimeout(timerId);
      const win = window as Window & {
        cancelIdleCallback?: (id: number) => void;
      };
      if (idleId !== null && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
    };
  }, [motionEnabled]);

  const enter = (delay: number) =>
    motionEnabled
      ? {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: EASE },
        }
      : {
        initial: { opacity: 1, y: 0 },
        animate: { opacity: 1, y: 0 },
      };

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Anshuman Mishra - Software Engineer"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-canvas pt-24 sm:pt-28"
    >
      {/* Subtle interactive 3D sculpture deferred until after paint/idle */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-700 ${
          mountScene ? "opacity-50" : "opacity-0"
        }`}
      >
        {mountScene && <HeroScene motionEnabled={motionEnabled} theme={theme} />}
      </div>

      {/* Gentle surface readability mask keeping typography calm over the 3D scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-canvas via-canvas/75 to-canvas/35"
      />

      {/* Main Asymmetric Editorial Split */}
      <div className="ds-container relative z-10 flex flex-1 items-center py-8 sm:py-12 lg:py-16">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Column: Primary Identity, Capabilities & Actions */}
          <div className="flex flex-col items-start lg:col-span-7">
            {/* Calm availability status (static dot, semantic positive token) */}
            <m.div
              {...enter(0.04)}
              className="inline-flex items-center gap-2 rounded-tag border border-hairline bg-surface px-3 py-1.5"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-positive"
              />
              <span className="font-mono text-xs text-ink-secondary">
                Open to software engineering opportunities
              </span>
            </m.div>

            {/* Primary Focus: Name - always painted immediately for fast LCP */}
            <h1 className="mt-6 font-serif text-[clamp(3.25rem,7.2vw,6rem)] font-normal leading-[0.98] tracking-[-0.03em] text-ink">
              {SITE_CONFIG.firstName} {SITE_CONFIG.lastName}
            </h1>

            {/* Sophisticated Software Engineer Lead */}
            <p className="mt-5 max-w-[36rem] font-sans text-lg font-normal leading-[1.5] text-ink-secondary sm:text-xl">
              Software engineer designing dependable backend systems, full-stack
              products, and Generative AI workflows
            </p>

            {/* Quiet Real-Monospace Discipline Line */}
            <m.p
              {...enter(0.12)}
              className="mt-4 font-mono text-xs leading-relaxed text-ink-muted"
            >
              Backend engineering · Full-stack development · Generative AI
            </m.p>

            {/* Primary & Secondary Actions */}
            <m.div
              {...enter(0.18)}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a href="#work" className="ds-btn-primary">
                <span>View projects</span>
                <ArrowDown className="h-4 w-4" strokeWidth={1.6} />
              </a>

              <a
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="ds-btn-secondary"
              >
                <span>Resume</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </a>
            </m.div>

            {/* Quiet Direct Social Links Row */}
            <m.div
              {...enter(0.24)}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-hairline pt-6"
            >
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="ds-btn-ghost"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="ds-btn-ghost"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label="Send email"
                className="ds-btn-ghost"
              >
                <Mail className="h-4 w-4" strokeWidth={1.6} />
                <span>Email</span>
              </a>
            </m.div>
          </div>

          {/* Right Column: Clean Editorial Portrait Composition */}
          <div className="mx-auto w-full max-w-[440px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[460px]">
            <div className="hero-portrait-stage relative rounded-panel border border-hairline bg-surface p-2.5 shadow-[var(--shadow-card-hover)]">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-media bg-canvas-subtle">
                <Image
                  src={SITE_CONFIG.portraitSrc}
                  alt={SITE_CONFIG.portraitAlt}
                  fill
                  preload
                  fetchPriority="high"
                  quality={82}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 440px, 460px"
                  className="hero-img-dark object-cover object-[50%_18%] transition-opacity duration-500"
                />
                <Image
                  src={SITE_CONFIG.portraitLightSrc}
                  alt=""
                  aria-hidden="true"
                  fill
                  loading={theme === "light" ? "eager" : "lazy"}
                  quality={82}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 440px, 460px"
                  className="hero-img-light object-cover object-[50%_18%] opacity-0 transition-opacity duration-500"
                />
              </div>

              {/* Clean architectural caption bar nested inside frame */}
              <div className="mt-2.5 flex items-center justify-between px-1.5 pb-0.5 font-mono text-xs text-ink-muted">
                <span>{SITE_CONFIG.location}</span>
                <span className="text-ink-secondary">NIT Jalandhar</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hairline Metadata Strip */}
      <m.div
        {...enter(0.3)}
        className="ds-container relative z-10 border-t border-hairline py-5"
      >
        <div className="flex flex-col items-start justify-between gap-2 font-mono text-xs text-ink-muted sm:flex-row sm:items-center">
          <span>B.Tech Information Technology · Class of 2028</span>
          <a
            href="#about"
            className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors duration-180 hover:text-accent"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.6} />
          </a>
        </div>
      </m.div>
    </section>
  );
}
