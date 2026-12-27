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

export function Footer() {
  const { motionEnabled } = useMotionPreference();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [draftOpened, setDraftOpened] = useState(false);

  const handleCopyEmail = async () => {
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
    setError(null);

    if (!message.trim()) {
      setError("Please enter a short message before opening your email draft.");
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address or leave it blank.");
      return;
    }

    const subject = name.trim()
      ? `Hello from ${name.trim()} - Portfolio Inquiry`
      : "Hello Anshuman - Portfolio Inquiry";

    const lines = [
      message.trim(),
      "",
      name.trim() ? `- ${name.trim()}` : "",
      email.trim() ? `Email: ${email.trim()}` : "",
    ].filter((line, idx, arr) => !(line === "" && arr[idx - 1] === ""));

    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(lines.join("\n"))}`;

    setDraftOpened(true);
    window.setTimeout(() => setDraftOpened(false), 3800);
  };

  return (
    <footer
      id="contact"
      className="ds-section overflow-hidden bg-canvas-subtle pb-12"
    >
      <div className="ds-container">
        {/* Clean restrained dashed arc motif */}
        <div
          aria-hidden="true"
          className="relative mx-auto mb-12 hidden h-10 w-full max-w-5xl items-center justify-center sm:flex"
        >
          <svg
            viewBox="0 0 1000 48"
            fill="none"
            className="h-full w-full"
            preserveAspectRatio="none"
          >
            <path
              className="contact-arc-path"
              d="M 10 38 Q 280 4, 500 22 T 990 12"
              stroke="var(--border-strong)"
              strokeWidth="1.25"
              strokeDasharray="6 7"
            />
          </svg>
          <Send
            className="absolute left-1/2 top-1 h-4 w-4 -translate-x-1/2 -rotate-12 text-accent"
            strokeWidth={1.6}
          />
        </div>

        {/* Two-column Contact layout */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column */}
          <motion.div
            initial={motionEnabled ? { opacity: 0, y: 12 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.44, ease: EASE }}
            className="lg:col-span-5"
          >
            <p className="ds-eyebrow">08 / Contact</p>

            <h2 className="ds-heading mt-4">
              I&apos;m {SITE_CONFIG.firstName}, nice to meet you
            </h2>

            <div className="mt-8 divide-y divide-hairline border-y border-hairline">
              <div className="flex items-center justify-between gap-3 py-4">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex min-w-0 items-center gap-3 font-sans text-body text-ink transition-colors duration-fast ease-editorial hover:text-accent"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.6} />
                  <span className="truncate">{SITE_CONFIG.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-tag px-2 font-mono text-xs text-ink-muted transition-colors duration-fast ease-editorial hover:text-accent"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-positive" strokeWidth={1.75} />
                      <span className="text-positive">Copied</span>
                    </>
                  ) : (
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
                  )}
                </button>
              </div>

              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-3 py-4 font-sans text-body text-ink transition-colors duration-fast ease-editorial hover:text-accent"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <GithubIcon className="h-4 w-4 shrink-0 text-accent" />
                  <span className="truncate">github.com/anshuman0710</span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-ink-muted transition-colors group-hover:text-accent"
                  strokeWidth={1.6}
                />
              </a>

              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-3 py-4 font-sans text-body text-ink transition-colors duration-fast ease-editorial hover:text-accent"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <LinkedInIcon className="h-4 w-4 shrink-0 text-accent" />
                  <span className="truncate">
                    linkedin.com/in/anshuman-mishra-33271a335
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-ink-muted transition-colors group-hover:text-accent"
                  strokeWidth={1.6}
                />
              </a>

              <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-center gap-3 font-sans text-body text-ink transition-colors duration-fast ease-editorial hover:text-accent"
                >
                  <Phone className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.6} />
                  <span className="tabular-nums">{SITE_CONFIG.phone}</span>
                </a>
                <span className="ds-meta">{SITE_CONFIG.location}</span>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="ds-btn-secondary"
              >
                <span>Download resume</span>
                <ArrowDown className="h-4 w-4" strokeWidth={1.6} />
              </a>

              <a
                href={SITE_CONFIG.leetcode}
                target="_blank"
                rel="noreferrer"
                className="ds-btn-ghost ds-link px-2"
              >
                <span>LeetCode</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Send a Note Form Card */}
          <motion.div
            initial={motionEnabled ? { opacity: 0, y: 14 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.48, delay: 0.06, ease: EASE }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="ds-card rounded-panel p-6 sm:p-8"
            >
              <p className="ds-eyebrow">Send a note</p>
              <p className="mt-2 font-sans text-body text-ink-secondary">
                Opens your default email client pre-addressed to{" "}
                <span className="font-medium text-ink">
                  {SITE_CONFIG.email}
                </span>
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs text-ink-secondary"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="ds-input"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs text-ink-secondary"
                  >
                    Your email (optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="you@example.com"
                    className="ds-input"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs text-ink-secondary"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "contact-error" : undefined}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Share a role, project, or collaboration idea"
                  className="ds-input resize-none"
                />
              </div>

              {error && (
                <p
                  id="contact-error"
                  role="alert"
                  className="mt-3 font-sans text-caption text-negative"
                >
                  {error}
                </p>
              )}

              <button type="submit" className="ds-btn-primary mt-6 w-full">
                <Send className="h-4 w-4" strokeWidth={1.6} />
                <span>Open email draft</span>
              </button>

              {draftOpened && (
                <p className="mt-3 text-center font-mono text-xs text-positive">
                  Opening your email client with the draft ready
                </p>
              )}
            </form>
          </motion.div>
        </div>

        {/* Concise Footer Metadata */}
        <div className="mt-14 flex flex-col items-start justify-between gap-2 border-t border-hairline pt-6 font-mono text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}
          </p>
          <p>NIT Jalandhar · B.Tech IT &apos;28</p>
        </div>
      </div>
    </footer>
  );
}
