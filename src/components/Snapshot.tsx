"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ENGINEERING_SNAPSHOT, StatItem } from "@/lib/data";
import { useMotionPreference } from "@/components/MotionProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

function AnimatedStat({ stat }: { stat: StatItem }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const { motionEnabled } = useMotionPreference();

  // Never count up a calendar year (2028) or fixed GPA from zero; animate only quantities
  const shouldCount = stat.suffix === "+";
  const formattedFinal = stat.decimals
    ? stat.value.toFixed(stat.decimals)
    : String(stat.value);

  const [display, setDisplay] = useState(formattedFinal);

  useEffect(() => {
    if (!shouldCount || !inView || !motionEnabled) {
      setDisplay(formattedFinal);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(String(Math.round(stat.value * eased)));
      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
      } else {
        setDisplay(formattedFinal);
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [inView, motionEnabled, shouldCount, stat.value, formattedFinal]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {stat.suffix && <span className="text-accent">{stat.suffix}</span>}
    </span>
  );
}

export function Snapshot() {
  const { motionEnabled } = useMotionPreference();

  return (
    <section
      aria-label="Engineering snapshot"
      className="border-y border-hairline bg-canvas-subtle"
    >
      <div className="ds-container">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {ENGINEERING_SNAPSHOT.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={motionEnabled ? { opacity: 0, y: 10 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE }}
              className={`flex flex-col items-start justify-between py-10 md:py-12 ${
                idx % 2 === 1 ? "border-l border-hairline pl-6 md:pl-8" : "pr-4"
              } ${
                idx >= 2
                  ? "border-t border-hairline md:border-l md:border-t-0 md:pl-8"
                  : ""
              } ${idx === 0 ? "md:pl-0" : ""} ${
                idx === ENGINEERING_SNAPSHOT.length - 1 ? "md:pr-0" : "md:pr-6"
              }`}
            >
              <div className="font-mono text-figure-stat font-medium text-ink">
                <AnimatedStat stat={stat} />
              </div>
              <p className="mt-3 font-sans text-caption text-ink-secondary">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
