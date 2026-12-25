"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ENGINEERING_SNAPSHOT, StatItem } from "@/lib/data";
import { useMotionPreference } from "@/components/MotionProvider";

function AnimatedCounter({ stat }: { stat: StatItem }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const { motionEnabled } = useMotionPreference();
  const [display, setDisplay] = useState(
    stat.decimals ? stat.value.toFixed(stat.decimals) : String(stat.value)
  );

  useEffect(() => {
    if (!inView || !motionEnabled) {
      setDisplay(
        stat.decimals ? stat.value.toFixed(stat.decimals) : String(stat.value)
      );
      return;
    }

    const duration = 1200;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = stat.value * eased;
      setDisplay(
        stat.decimals
          ? current.toFixed(stat.decimals)
          : String(Math.round(current))
      );
      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
      } else {
        setDisplay(
          stat.decimals ? stat.value.toFixed(stat.decimals) : String(stat.value)
        );
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [inView, motionEnabled, stat.decimals, stat.value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {stat.suffix && (
        <span className="text-[#D98564]">{stat.suffix}</span>
      )}
    </span>
  );
}

export function Snapshot() {
  return (
    <section
      aria-label="Engineering snapshot metrics"
      className="relative z-20 border-y border-white/[0.11] bg-[#101010]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-white/[0.1] px-5 sm:px-10 md:grid-cols-4 md:divide-x md:divide-y-0 lg:px-14">
        {ENGINEERING_SNAPSHOT.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: 0.65,
              delay: idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col items-start justify-between py-10 pr-4 md:px-8 md:py-14 md:first:pl-0 md:last:pr-0"
          >
            <div className="font-serif text-[clamp(2.8rem,5.2vw,4.7rem)] font-light leading-none tracking-[-0.03em] text-[#EAE7E0]">
              <AnimatedCounter stat={stat} />
            </div>
            <p className="mt-4 font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#A5A29D] sm:text-[10px]">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
