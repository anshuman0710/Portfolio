"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Copy } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { MagneticButton } from "@/components/MagneticButton";

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="section-rule relative z-20 overflow-hidden bg-[#080808] px-5 pb-12 pt-28 sm:px-10 sm:pt-36 lg:px-14"
    >
      {/* Subtle copper horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 left-1/2 h-[380px] w-[860px] -translate-x-1/2 rounded-full bg-[#D98564]/[0.09] blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#D98564]">
            08 / The Next Chapter
          </p>

          <h2 className="mt-5 max-w-5xl font-serif text-[clamp(3.1rem,8.4vw,7.4rem)] font-light leading-[0.94] tracking-[-0.035em] text-[#EAE7E0]">
            Something great
            <br />
            starts with a{" "}
            <span className="italic text-[#D98564]">hello.</span>
          </h2>

          <p className="mt-7 max-w-xl text-sm font-light leading-relaxed text-[#A5A29D] sm:text-base">
            I&apos;m always interested in exciting engineering challenges,
            meaningful collaborations and opportunities to build something
            impactful.
          </p>

          {/* Primary CTAs */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton
              href={`mailto:${SITE_CONFIG.email}`}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#EAE7E0] px-7 py-4 font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#080808] transition-colors duration-300 hover:bg-[#D98564]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </MagneticButton>

            <MagneticButton
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/[0.18] bg-[#121212] px-7 py-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#EAE7E0] transition-colors duration-300 hover:border-[#D98564] hover:text-[#D98564]"
            >
              <span>Download Resume</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </MagneticButton>
          </div>
        </motion.div>

        {/* Contact Details Strip */}
        <div className="mt-16 flex flex-col gap-6 border-y border-white/[0.11] py-8 md:flex-row md:items-center md:justify-between">
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="group inline-flex w-fit items-center gap-3 text-left font-serif text-2xl font-light text-[#EAE7E0] transition-colors hover:text-[#D98564] sm:text-3xl"
          >
            <span>{SITE_CONFIG.email}</span>
            <span className="editorial-pill flex h-8 w-8 items-center justify-center rounded-full text-[#EAE7E0] transition-colors group-hover:border-[#D98564]">
              {copied ? (
                <Check className="h-3.5 w-3.5 text-[#D98564]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </span>
            {copied && (
              <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#D98564]">
                Copied
              </span>
            )}
          </button>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#A5A29D] transition-colors hover:text-[#EAE7E0]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3 text-[#D98564] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#A5A29D] transition-colors hover:text-[#EAE7E0]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3 text-[#D98564] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={SITE_CONFIG.leetcode}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#A5A29D] transition-colors hover:text-[#EAE7E0]"
            >
              <span>LeetCode</span>
              <ArrowUpRight className="h-3 w-3 text-[#D98564] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/[^+\d]/g, "")}`}
              className="group inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#A5A29D] transition-colors hover:text-[#EAE7E0]"
            >
              <span>{SITE_CONFIG.phone}</span>
            </a>
          </div>
        </div>

        {/* Minimal Footer */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 font-mono text-[9.5px] uppercase tracking-[0.24em] text-[#A5A29D]/80 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name} · NIT Jalandhar
          </p>
          <p>An engineer&apos;s mind · A creator&apos;s curiosity</p>
        </div>
      </div>
    </footer>
  );
}
