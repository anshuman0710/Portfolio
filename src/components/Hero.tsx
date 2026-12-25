"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { useMotionPreference } from "@/components/MotionProvider";
import { useTheme } from "@/components/ThemeProvider";
import { MagneticButton } from "@/components/MagneticButton";

const HeroScene = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
});

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hasEndedRef = useRef(false);
  const { motionEnabled } = useMotionPreference();
  const { theme } = useTheme();
  const [lightPos, setLightPos] = useState({ x: 50, y: 42 });

  // Play once in Dark Mode and stay parked on the first frame once ended
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (theme === "dark" && motionEnabled && !hasEndedRef.current) {
      video.play().catch(() => {});
    } else if (!hasEndedRef.current) {
      video.pause();
    }
  }, [theme, motionEnabled]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!motionEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setLightPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      aria-label="Anshuman Mishra - Hero"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#080808] px-5 pb-8 pt-24 sm:px-10 sm:pb-10 sm:pt-28 lg:px-14"
    >
      {/* Interactive Three.js Liquid-Chrome Sculpture & Particle Field behind portrait */}
      <HeroScene motionEnabled={motionEnabled} theme={theme} />

      {/* Mouse-responsive subtle studio glow */}
      <div
        aria-hidden="true"
        className="hero-spotlight pointer-events-none absolute inset-0 z-[1] transition-opacity duration-500"
        style={{
          ["--hx" as string]: `${lightPos.x}%`,
          ["--hy" as string]: `${lightPos.y}%`,
          background: `radial-gradient(640px circle at ${lightPos.x}% ${lightPos.y}%, rgba(217, 133, 100, 0.12), transparent 55%)`,
        }}
      />

      {/* Ambient deep vignette */}
      <div
        aria-hidden="true"
        className="hero-vignette pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(ellipse 75% 70% at 50% 48%, rgba(8,8,8,0.18) 0%, rgba(8,8,8,0.68) 72%, #080808 100%)",
        }}
      />

      {/* Top Editorial Metadata Strip */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-end"
      >
        <div className="text-right font-mono text-[10px] uppercase tracking-[0.22em] text-[#A5A29D]">
          <p className="text-[#EAE7E0]">{SITE_CONFIG.heroInstitution}</p>
          <p className="mt-1 text-[#D98564]">{SITE_CONFIG.heroClass}</p>
        </div>
      </motion.div>

      {/* Center Stage: Portrait + Overlapping Giant Serif Identity */}
      <div className="relative z-10 mx-auto my-10 flex w-full max-w-7xl flex-1 flex-col items-center justify-center sm:mb-14 sm:mt-6">
        {/* Existing User Portrait Frame (Untouched Real Photo!) */}
        <motion.div
          style={motionEnabled ? { y: portraitY, scale: portraitScale } : undefined}
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="hero-portrait-frame relative aspect-[16/11] w-[min(88vw,700px)] overflow-hidden rounded-[2rem] border border-white/[0.12] bg-[#101010] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.95)] sm:aspect-[16/10] sm:w-[min(74vw,760px)]"
        >
          <div className="relative h-full w-full overflow-hidden rounded-[inherit]">
            <video
              ref={videoRef}
              src={SITE_CONFIG.portraitVideoSrc}
              poster={SITE_CONFIG.portraitPosterDark}
              autoPlay
              muted
              playsInline
              preload="auto"
              onEnded={(e) => {
                hasEndedRef.current = true;
                const video = e.currentTarget;
                video.pause();
                video.currentTime = 0;
              }}
              aria-label={SITE_CONFIG.portraitAlt}
              className="hero-img-dark h-full w-full object-cover object-[50%_18%] transition-opacity duration-500"
            />
            <img
              src={SITE_CONFIG.portraitLightSrc}
              alt={SITE_CONFIG.portraitAlt}
              fetchPriority="high"
              className="hero-img-light absolute inset-0 h-full w-full object-cover object-[50%_18%] opacity-0 transition-opacity duration-500"
            />
          </div>
          {/* Subtle atmospheric bottom & edge vignette blending portrait into #080808 */}
          <div
            aria-hidden="true"
            className="hero-portrait-scrim pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(8,8,8,0.88) 0%, rgba(8,8,8,0.22) 34%, transparent 65%), radial-gradient(ellipse at 50% 35%, transparent 52%, rgba(8,8,8,0.68) 100%)",
            }}
          />
          {/* Small corner coordinate marker */}
          <div className="pointer-events-none absolute right-5 top-5 hidden items-center gap-2 rounded-full bg-black/35 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-white/85 backdrop-blur-md sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D98564]" />
            <span>{SITE_CONFIG.location}</span>
          </div>
        </motion.div>

        {/* Massive Editorial Serif Headline overlapping lower edge of portrait */}
        <motion.div
          style={motionEnabled ? { y: titleY, opacity: titleOpacity } : undefined}
          className="hero-title-wrap relative z-20 -mt-16 flex flex-col items-center text-center sm:-mt-24 lg:-mt-28"
        >
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.95, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[clamp(3.35rem,11vw,9.4rem)] font-light leading-[0.88] tracking-[-0.035em] text-[#EAE7E0] drop-shadow-[0_20px_50px_rgba(0,0,0,0.92)]"
            >
              {SITE_CONFIG.firstName}{" "}
              <span className="italic font-normal text-[#D98564]">
                {SITE_CONFIG.lastName}
              </span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-2xl font-mono text-[10px] uppercase tracking-[0.24em] text-[#D98564]/95 sm:text-[10.5px]"
          >
            {SITE_CONFIG.roleLine}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-xl text-sm font-light leading-relaxed text-[#A5A29D] sm:text-base"
          >
            {SITE_CONFIG.heroTagline}
          </motion.p>

          {/* Hero CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
          >
            <MagneticButton
              href="#work"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#EAE7E0] px-6 py-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#080808] transition-colors duration-300 hover:bg-[#D98564]"
            >
              <span>Explore My Work</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/[0.18] bg-[#101010]/70 px-6 py-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#EAE7E0] backdrop-blur-md transition-colors duration-300 hover:border-[#D98564] hover:text-[#D98564]"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </MagneticButton>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Editorial Metadata Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.9 }}
        className="relative z-20 mx-auto mt-6 flex w-full max-w-7xl flex-col items-center justify-between gap-2 border-t border-white/[0.08] pt-6 font-mono text-[9.5px] uppercase tracking-[0.26em] text-[#A5A29D] sm:mt-8 sm:flex-row sm:text-[10px]"
      >
        <a
          href="#about"
          className="inline-flex items-center gap-2.5 transition-colors hover:text-[#EAE7E0]"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D98564]" />
          <span>{SITE_CONFIG.heroBottomLeft}</span>
        </a>
        <span>{SITE_CONFIG.heroBottomRight}</span>
      </motion.div>
    </section>
  );
}
