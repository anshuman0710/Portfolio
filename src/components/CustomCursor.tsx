"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMotionPreference } from "@/components/MotionProvider";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<"default" | "interactive" | "view">("default");
  const { motionEnabled } = useMotionPreference();

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 380, damping: 32, mass: 0.35 });
  const springY = useSpring(cursorY, { stiffness: 380, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (!motionEnabled) return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-cursor="view"]')) {
        setMode("view");
      } else if (target?.closest("a, button, [role='button']")) {
        setMode("interactive");
      } else {
        setMode("default");
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [cursorX, cursorY, motionEnabled]);

  if (!motionEnabled) return null;

  const isView = mode === "view";
  const isInteractive = mode === "interactive";

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      animate={{
        opacity: visible ? 1 : 0,
        width: isView ? 66 : isInteractive ? 42 : 16,
        height: isView ? 66 : isInteractive ? 42 : 16,
        marginLeft: isView ? -33 : isInteractive ? -21 : -8,
        marginTop: isView ? -33 : isInteractive ? -21 : -8,
        backgroundColor: isView
          ? "rgba(217, 133, 100, 0.94)"
          : isInteractive
            ? "rgba(217, 133, 100, 0.12)"
            : "rgba(234, 231, 224, 0.08)",
        borderColor: isView
          ? "rgba(217, 133, 100, 1)"
          : isInteractive
            ? "rgba(217, 133, 100, 0.75)"
            : "rgba(234, 231, 224, 0.45)",
      }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden items-center justify-center rounded-full border backdrop-blur-[2px] md:flex"
    >
      {isView && (
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#080808]">
          View
        </span>
      )}
    </motion.div>
  );
}
