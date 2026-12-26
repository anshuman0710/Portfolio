"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sparkles, Sun, X, ZapOff } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/data";
import { useMotionPreference } from "@/components/MotionProvider";
import { useTheme } from "@/components/ThemeProvider";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { motionEnabled, toggleMotion } = useMotionPreference();
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.querySelector(link.href)
    ).filter(Boolean) as Element[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-40 flex items-center justify-center px-4 pt-4 sm:px-6 sm:pt-5"
      >
        <nav
          aria-label="Primary navigation"
          className={`flex w-full max-w-6xl transform-gpu items-center justify-between gap-3 rounded-full px-3.5 py-2 transition-all duration-500 sm:px-5 ${
            scrolled
              ? "editorial-nav shadow-[0_18px_50px_rgba(0,0,0,0.65)]"
              : "border border-white/[0.11] bg-[#080808]/55 backdrop-blur-xl"
          }`}
        >
          {/* Brand */}
          <a
            href="#hero"
            onClick={() => setMobileOpen(false)}
            className="group flex shrink-0 items-center pl-1.5 text-[#EAE7E0]"
          >
            <span className="font-serif text-lg tracking-[-0.01em] text-[#EAE7E0] transition-colors group-hover:text-[#D98564] sm:text-xl">
              {SITE_CONFIG.name}
            </span>
          </a>

          {/* Center Desktop Links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                      isActive
                        ? "text-[#EAE7E0]"
                        : "text-[#A5A29D] hover:text-[#EAE7E0]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavDot"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-full border border-[#D98564]/35 bg-[#D98564]/10"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Controls: Icon-Only Theme Toggle + Motion Toggle + CTA */}
          <div className="flex shrink-0 items-center gap-2">
            {/* Dark / Light Theme Icon Button */}
            <button
              type="button"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                toggleTheme({
                  x: rect.left + rect.width / 2,
                  y: rect.top + rect.height / 2,
                });
              }}
              title={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
              aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.13] bg-[#151515]/80 text-[#D98564] transition-all duration-300 hover:-translate-y-[1px] hover:border-[#D98564]/60 active:scale-[0.95]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-center"
                >
                  {isLight ? (
                    <Sun className="h-3.5 w-3.5" />
                  ) : (
                    <Moon className="h-3.5 w-3.5" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            {/* Motion On/Off Icon Button */}
            <button
              type="button"
              onClick={toggleMotion}
              aria-pressed={motionEnabled}
              title={motionEnabled ? "Disable Motion" : "Enable Motion"}
              aria-label={`Toggle animations ${motionEnabled ? "off" : "on"}`}
              className={`hidden h-8 w-8 items-center justify-center rounded-full border bg-[#151515]/80 transition-all duration-300 hover:-translate-y-[1px] active:scale-[0.95] sm:flex ${
                motionEnabled
                  ? "border-[#D98564]/45 text-[#D98564] hover:border-[#D98564]"
                  : "border-white/[0.13] text-[#A5A29D] hover:border-white/[0.28] hover:text-[#EAE7E0]"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={motionEnabled ? "on" : "off"}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-center"
                >
                  {motionEnabled ? (
                    <Sparkles className="h-3.5 w-3.5" />
                  ) : (
                    <ZapOff className="h-3.5 w-3.5" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            <a
              href="#contact"
              className="group hidden items-center gap-1.5 rounded-full bg-[#EAE7E0] px-4 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#080808] transition-all duration-300 hover:bg-[#D98564] hover:text-[#080808] sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.14] bg-[#151515] text-[#EAE7E0] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Fullscreen Editorial Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#080808]/98 px-6 pb-10 pt-28 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col divide-y divide-white/[0.1]">
              {NAV_LINKS.map((link, idx) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-baseline justify-between py-5 font-serif text-4xl font-light text-[#EAE7E0] transition-colors hover:text-[#D98564]"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-[#A5A29D]">
                      0{idx + 1}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    toggleTheme({
                      x: rect.left + rect.width / 2,
                      y: rect.top + rect.height / 2,
                    });
                  }}
                  title={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
                  aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
                  className="flex h-12 flex-1 items-center justify-center rounded-full border border-white/[0.14] bg-[#151515] text-[#D98564] transition-all duration-300 active:scale-[0.98]"
                >
                  {isLight ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </button>

                <button
                  type="button"
                  onClick={toggleMotion}
                  aria-pressed={motionEnabled}
                  title={motionEnabled ? "Disable Motion" : "Enable Motion"}
                  aria-label={`Toggle animations ${motionEnabled ? "off" : "on"}`}
                  className={`flex h-12 flex-1 items-center justify-center rounded-full border bg-[#151515] transition-all duration-300 active:scale-[0.98] ${
                    motionEnabled
                      ? "border-[#D98564]/45 text-[#D98564]"
                      : "border-white/[0.14] text-[#A5A29D]"
                  }`}
                >
                  {motionEnabled ? (
                    <Sparkles className="h-4 w-4" />
                  ) : (
                    <ZapOff className="h-4 w-4" />
                  )}
                </button>
              </div>

              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#EAE7E0] py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-[#080808]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
