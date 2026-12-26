"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useMotionPreference } from "@/components/MotionProvider";

/**
 * Lightweight native-RAF Lenis smooth scroll.
 * Removed unused GSAP/ScrollTrigger ticker overhead (~70 kB JS saved).
 */
export function SmoothScroll() {
  const { motionEnabled } = useMotionPreference();

  useEffect(() => {
    if (!motionEnabled) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
      syncTouch: false,
      anchors: false,
    });

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const section = document.querySelector(href);
      if (!section) return;

      event.preventDefault();
      lenis.scrollTo(section as HTMLElement, {
        offset: -32,
        duration: 1.05,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      lenis.destroy();
    };
  }, [motionEnabled]);

  return null;
}
