"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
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

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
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

export function Footer() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [draftOpened, setDraftOpened] = useState(false);

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = name.trim()
      ? `Hello from ${name.trim()} - Portfolio Inquiry`
      : "Hello Anshuman - Portfolio Inquiry";

    const lines = [
      message.trim() || "Hi Anshuman,",
      "",
      name.trim() ? `- ${name.trim()}` : "",
      email.trim() ? `Email: ${email.trim()}` : "",
    ].filter((line, idx, arr) => !(line === "" && arr[idx - 1] === ""));

    const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(lines.join("\n"))}`;

    window.location.href = mailtoUrl;
    setDraftOpened(true);
    window.setTimeout(() => setDraftOpened(false), 3800);
  };

  return (
    <footer
      id="contact"
      className="section-rule relative z-20 overflow-hidden bg-[#080808] px-5 pb-12 pt-16 sm:px-10 sm:pt-24 lg:px-14"
    >
      {/* Subtle bottom copper ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 left-1/2 h-[380px] w-[860px] -translate-x-1/2 rounded-full bg-[#D98564]/[0.08] blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Decorative dashed arc with paper plane echoing reference layout */}
        <div
          aria-hidden="true"
          className="relative mx-auto mb-14 hidden h-12 w-full max-w-5xl items-center justify-center sm:flex"
        >
          <svg
            viewBox="0 0 1000 60"
            fill="none"
            className="h-full w-full overflow-visible"
            preserveAspectRatio="none"
          >
            <path
              className="contact-arc-path"
              d="M 10 46 Q 280 2, 500 28 T 990 14"
              stroke="rgba(217, 133, 100, 0.35)"
              strokeWidth="1.25"
              strokeDasharray="6 7"
            />
          </svg>
          <Send className="absolute left-[48%] top-2 h-5 w-5 -rotate-12 text-[#D98564]" />
        </div>

        {/* Two-column editorial Contact grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Heading + Hairline Contact Rows */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="inline-flex items-center gap-2 rounded-sm border border-[#D98564]/30 bg-[#D98564]/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.24em] text-[#D98564]">
              08 / Contact
            </p>

            <h2 className="mt-5 font-serif text-[clamp(2.85rem,5.4vw,4.5rem)] font-light leading-[0.98] tracking-[-0.03em] text-[#EAE7E0]">
              I&apos;m {SITE_CONFIG.firstName},
              <br />
              <span className="italic text-[#D98564]">nice to meet you</span>
            </h2>

            {/* Hairline contact list */}
            <div className="mt-9 divide-y divide-white/[0.11] border-y border-white/[0.11]">
              <div className="group flex items-center justify-between gap-3 py-4">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex min-w-0 items-center gap-3.5 text-sm font-light text-[#EAE7E0] transition-colors hover:text-[#D98564]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#D98564]" />
                  <span className="truncate">{SITE_CONFIG.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#A5A29D] transition-colors hover:text-[#D98564]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D98564]" />
                      <span className="text-[#D98564]">Copied</span>
                    </>
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-3 py-4 text-sm font-light text-[#EAE7E0] transition-colors hover:text-[#D98564]"
              >
                <span className="flex min-w-0 items-center gap-3.5">
                  <GithubIcon className="h-4 w-4 shrink-0 text-[#D98564]" />
                  <span className="truncate">github.com/anshuman0710</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A5A29D] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#D98564]" />
              </a>

              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-3 py-4 text-sm font-light text-[#EAE7E0] transition-colors hover:text-[#D98564]"
              >
                <span className="flex min-w-0 items-center gap-3.5">
                  <LinkedInIcon className="h-4 w-4 shrink-0 text-[#D98564]" />
                  <span className="truncate">
                    linkedin.com/in/anshuman-mishra-33271a335
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A5A29D] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#D98564]" />
              </a>

              <div className="flex items-center justify-between gap-3 py-4">
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-center gap-3.5 text-sm font-light text-[#EAE7E0] transition-colors hover:text-[#D98564]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#D98564]" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#A5A29D]">
                  Jalandhar, Punjab
                </span>
              </div>
            </div>

            {/* Resume CTA */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/[0.16] bg-[#141415] px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#EAE7E0] transition-colors hover:border-[#D98564] hover:text-[#D98564]"
              >
                <span>Download Resume</span>
                <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
              </a>

              <a
                href={SITE_CONFIG.leetcode}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A29D] transition-colors hover:border-[#D98564]/60 hover:text-[#EAE7E0]"
              >
                <span>LeetCode</span>
                <ArrowUpRight className="h-3 w-3 text-[#D98564]" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Editorial Send-a-Note Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="editorial-card rounded-[1.75rem] p-6 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)] sm:p-10"
            >
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#D98564]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D98564]" />
                <span>Send a Note</span>
              </div>

              <p className="mt-2.5 text-sm font-light text-[#A5A29D]">
                Opens your default email client pre-addressed to{" "}
                <span className="font-normal text-[#EAE7E0]">
                  {SITE_CONFIG.email}
                </span>
                .
              </p>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#A5A29D]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Sharma"
                    className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#141415] px-4 py-3 text-sm font-light text-[#EAE7E0] placeholder:text-[#666] transition-colors focus:border-[#D98564] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#A5A29D]"
                  >
                    Your Email (Optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#141415] px-4 py-3 text-sm font-light text-[#EAE7E0] placeholder:text-[#666] transition-colors focus:border-[#D98564] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#A5A29D]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me a little about the role, project, or idea..."
                  className="mt-2 w-full resize-none rounded-xl border border-white/[0.12] bg-[#141415] px-4 py-3 text-sm font-light leading-relaxed text-[#EAE7E0] placeholder:text-[#666] transition-colors focus:border-[#D98564] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="group mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#D98564] px-6 py-3.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#080808] transition-all duration-300 hover:bg-[#EAE7E0]"
              >
                <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <span>Open Email Draft</span>
              </button>

              {draftOpened && (
                <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[#D98564]">
                  Opening your email client with the draft ready
                </p>
              )}
            </form>
          </motion.div>
        </div>

        {/* Minimal Footer */}
        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-white/[0.1] pt-8 font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#A5A29D]/80 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name} · NIT Jalandhar
          </p>
          <p>An engineer&apos;s mind · A creator&apos;s curiosity</p>
        </div>
      </div>
    </footer>
  );
}
