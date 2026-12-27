"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Menu,
  Moon,
  Pause,
  Sun,
  X,
} from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/data";
import { useMotionPreference } from "@/components/MotionProvider";
import { useTheme } from "@/components/ThemeProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [indicator, setIndicator] = useState<{
    left: number;
    width: number;
    visible: boolean;
    animatePos: boolean;
  }>({ left: 0, width: 0, visible: false, animatePos: false });
  const [mobileOpen, setMobileOpen] = useState(false);
  const navListRef = useRef<HTMLUListElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileCloseRef = useRef<HTMLButtonElement | null>(null);

  const { motionEnabled, toggleMotion } = useMotionPreference();
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  // Position the single sliding underline beneath the hovered link (or active section)
  const targetHref = hoveredHref ?? activeId;
  const updateIndicator = useCallback(() => {
    const listEl = navListRef.current;
    const linkEl = targetHref ? linkRefs.current[targetHref] : null;
    if (!listEl || !linkEl) {
      setIndicator((prev) =>
        prev.visible ? { ...prev, visible: false, animatePos: false } : prev
      );
      return;
    }

    const listRect = listEl.getBoundingClientRect();
    const linkRect = linkEl.getBoundingClientRect();
    const inset = 12;
    setIndicator((prev) => ({
      left: linkRect.left - listRect.left + inset,
      width: Math.max(0, linkRect.width - inset * 2),
      visible: true,
      animatePos: prev.visible,
    }));
  }, [targetHref]);

  useEffect(() => {
    updateIndicator();
  }, [updateIndicator]);

  useEffect(() => {
    window.addEventListener("resize", updateIndicator, { passive: true });
    return () => window.removeEventListener("resize", updateIndicator);
  }, [updateIndicator]);

  // Subtle surface elevation after leaving the very top of the hero
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section cleanly via IntersectionObserver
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
      { rootMargin: "-32% 0px -56% 0px", threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close mobile drawer on Escape and manage body scroll + focus restoration
  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    window.requestAnimationFrame(() => {
      menuButtonRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => {
      mobileCloseRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMobile();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen, closeMobile]);

  const handleThemeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
        <nav
          aria-label="Primary navigation"
          className={`mx-auto flex h-14 w-full max-w-editorial items-center justify-between gap-4 rounded-card px-4 transition-[background-color,border-color,box-shadow] duration-base ease-editorial sm:px-5 ${scrolled
            ? "editorial-nav"
            : "border border-transparent bg-canvas/70 backdrop-blur-sm"
            }`}
        >
          {/* Wordmark */}
          <a
            href="#hero"
            onClick={() => setMobileOpen(false)}
            className="shrink-0 font-serif text-xl font-medium tracking-[-0.02em] text-ink transition-colors duration-fast ease-editorial hover:text-accent"
          >
            {SITE_CONFIG.name}
          </a>

          {/* Desktop Section Links with single smooth sliding indicator */}
          <ul
            ref={navListRef}
            onMouseLeave={() => setHoveredHref(null)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setHoveredHref(null);
              }
            }}
            className="relative hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.href;
              const isHighlighted = targetHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    ref={(el) => {
                      linkRefs.current[link.href] = el;
                    }}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    onMouseEnter={() => setHoveredHref(link.href)}
                    onFocus={() => setHoveredHref(link.href)}
                    className={`relative inline-flex h-9 items-center px-3 font-sans text-[13.5px] font-medium transition-colors duration-fast ease-editorial ${
                      isHighlighted
                        ? "text-ink"
                        : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              );
            })}

            <span
              aria-hidden="true"
              style={{
                width: `${indicator.width}px`,
                transform: `translate3d(${indicator.left}px, 0, 0)`,
                opacity: indicator.visible ? 1 : 0,
              }}
              className={`pointer-events-none absolute bottom-1 left-0 h-[1.5px] rounded-full bg-accent will-change-transform ${
                motionEnabled
                  ? indicator.animatePos
                    ? "transition-[transform,width,opacity] duration-300 ease-editorial"
                    : "transition-opacity duration-200 ease-editorial"
                  : ""
              }`}
            />
          </ul>

          {/* Right Controls: Theme + Motion Icons + Primary CTA */}
          <div className="flex shrink-0 items-center gap-2">
            {/* Theme toggle icon button */}
            <button
              type="button"
              onClick={handleThemeClick}
              title={isLight ? "Switch to dark mode" : "Switch to light mode"}
              aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
              className="flex h-9 w-9 items-center justify-center rounded-control border border-hairline bg-surface text-ink-secondary transition-colors duration-fast ease-editorial hover:border-hairline-strong hover:text-accent"
            >
              <AnimatePresence mode="wait" initial={false}>
                <m.span
                  key={theme}
                  initial={motionEnabled ? { rotate: -60, opacity: 0, scale: 0.8 } : false}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={motionEnabled ? { rotate: 60, opacity: 0, scale: 0.8 } : undefined}
                  transition={{ duration: 0.18, ease: EASE }}
                  className="flex items-center justify-center"
                >
                  {isLight ? (
                    <Sun className="h-4 w-4" strokeWidth={1.6} />
                  ) : (
                    <Moon className="h-4 w-4" strokeWidth={1.6} />
                  )}
                </m.span>
              </AnimatePresence>
            </button>

            {/* Motion toggle icon button */}
            <button
              type="button"
              onClick={toggleMotion}
              aria-pressed={motionEnabled}
              title={motionEnabled ? "Reduce motion" : "Enable motion"}
              aria-label={motionEnabled ? "Reduce motion" : "Enable motion"}
              className={`hidden h-9 w-9 items-center justify-center rounded-control border transition-colors duration-fast ease-editorial sm:flex ${motionEnabled
                ? "border-hairline bg-surface text-accent hover:border-hairline-strong"
                : "border-hairline bg-surface text-ink-muted hover:border-hairline-strong hover:text-ink"
                }`}
            >
              {motionEnabled ? (
                <Activity className="h-4 w-4" strokeWidth={1.6} />
              ) : (
                <Pause className="h-4 w-4" strokeWidth={1.6} />
              )}
            </button>

            {/* Primary Contact CTA */}
            <a
              href="#contact"
              className="hidden h-9 items-center gap-1.5 rounded-control bg-ink px-4 font-sans text-[13px] font-medium text-canvas transition-colors duration-fast ease-editorial hover:bg-accent hover:text-accent-ink sm:inline-flex"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>

            {/* Mobile Menu Trigger */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="flex h-9 w-9 items-center justify-center rounded-control border border-hairline bg-surface text-ink transition-colors duration-fast ease-editorial hover:border-hairline-strong lg:hidden"
            >
              <Menu className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </nav>
      </header>

      {/* Accessible Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-canvas px-5 pb-8 pt-5 lg:hidden"
          >
            {/* Drawer Header */}
            <div className="flex h-14 items-center justify-between border-b border-hairline">
              <a
                href="#hero"
                onClick={closeMobile}
                className="font-serif text-xl font-medium tracking-[-0.02em] text-ink"
              >
                {SITE_CONFIG.name}
              </a>

              <button
                ref={mobileCloseRef}
                type="button"
                onClick={closeMobile}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-control border border-hairline bg-surface text-ink transition-colors duration-fast ease-editorial hover:border-hairline-strong"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            {/* Section Links */}
            <ul className="my-auto flex flex-col divide-y divide-hairline">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeId === link.href;
                return (
                  <m.li
                    key={link.href}
                    initial={motionEnabled ? { opacity: 0, y: 10 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.24,
                      delay: 0.03 * idx,
                      ease: EASE,
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={closeMobile}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex items-baseline justify-between py-4 transition-colors duration-fast ease-editorial ${isActive ? "text-accent" : "text-ink hover:text-accent"
                        }`}
                    >
                      <span className="font-serif text-3xl font-normal tracking-[-0.02em]">
                        {link.label}
                      </span>
                      <span className="font-mono text-xs text-ink-muted tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </a>
                  </m.li>
                );
              })}
            </ul>

            {/* Bottom Controls */}
            <div className="space-y-3 border-t border-hairline pt-6">
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleThemeClick}
                  aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
                  className="ds-btn-secondary w-full"
                >
                  {isLight ? (
                    <Sun className="h-4 w-4 text-accent" strokeWidth={1.6} />
                  ) : (
                    <Moon className="h-4 w-4 text-accent" strokeWidth={1.6} />
                  )}
                  <span>{isLight ? "Light" : "Dark"}</span>
                </button>

                <button
                  type="button"
                  onClick={toggleMotion}
                  aria-pressed={motionEnabled}
                  aria-label={motionEnabled ? "Reduce motion" : "Enable motion"}
                  className="ds-btn-secondary w-full"
                >
                  {motionEnabled ? (
                    <Activity className="h-4 w-4 text-accent" strokeWidth={1.6} />
                  ) : (
                    <Pause className="h-4 w-4 text-ink-muted" strokeWidth={1.6} />
                  )}
                  <span>{motionEnabled ? "Motion" : "Reduced"}</span>
                </button>
              </div>

              <a
                href="#contact"
                onClick={closeMobile}
                className="ds-btn-primary w-full"
              >
                <span>Let&apos;s talk</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
