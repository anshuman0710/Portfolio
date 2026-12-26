"use client";

import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import * as THREE from "three";
import { SKILL_CATEGORIES } from "@/lib/data";

class SceneErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full items-center justify-center font-mono text-[10px] uppercase tracking-[0.22em] text-[#A5A29D]">
          3D Constellation Unavailable
        </div>
      );
    }
    return this.props.children;
  }
}

const CONNECTIONS: [number, number][] = [
  [0, 1], // Programming - Frontend
  [0, 2], // Programming - Backend
  [0, 6], // Programming - Core CS
  [1, 2], // Frontend - Backend
  [2, 3], // Backend - Databases
  [2, 4], // Backend - Real-Time
  [2, 5], // Backend - AI
  [3, 5], // Databases - AI
  [4, 1], // Real-Time - Frontend
  [5, 6], // AI - Core CS
];

function Constellation({
  activeId,
  onSelect,
  motionEnabled,
  isLight,
}: {
  activeId: string;
  onSelect: (id: string) => void;
  motionEnabled: boolean;
  isLight: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  const activeIndex = useMemo(
    () => SKILL_CATEGORIES.findIndex((c) => c.id === activeId),
    [activeId]
  );

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    if (!motionEnabled) return;
    const dt = Math.min(delta, 0.05);
    pointer.current.x = THREE.MathUtils.lerp(pointer.current.x, state.pointer.x, 0.05);
    pointer.current.y = THREE.MathUtils.lerp(pointer.current.y, state.pointer.y, 0.05);

    groupRef.current.rotation.y += dt * 0.1;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      pointer.current.y * 0.28,
      0.04
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -pointer.current.x * 0.12,
      0.04
    );
  });

  return (
    <group ref={groupRef}>
      {/* Connecting edges */}
      {CONNECTIONS.map(([a, b]) => {
        const isHighlighted = a === activeIndex || b === activeIndex;
        return (
          <Line
            key={`${a}-${b}`}
            points={[SKILL_CATEGORIES[a].position, SKILL_CATEGORIES[b].position]}
            color={
              isHighlighted
                ? isLight
                  ? "#1D4ED8"
                  : "#D98564"
                : isLight
                  ? "#64748B"
                  : "#EAE7E0"
            }
            opacity={isHighlighted ? 0.72 : isLight ? 0.25 : 0.14}
            transparent
            lineWidth={isHighlighted ? 1.5 : 0.75}
          />
        );
      })}

      {/* Category nodes */}
      {SKILL_CATEGORIES.map((category) => {
        const isActive = category.id === activeId;
        const accentColor = isLight ? "#1D4ED8" : "#D98564";
        return (
          <group key={category.id} position={category.position}>
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelect(category.id);
              }}
              onPointerOver={() => {
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                document.body.style.cursor = "auto";
              }}
              scale={isActive ? 1.35 : 0.92}
            >
              <octahedronGeometry args={[0.18, 0]} />
              <meshStandardMaterial
                color={isActive ? accentColor : isLight ? "#94A3B8" : "#EAE7E0"}
                metalness={isLight ? 0.55 : 0.85}
                roughness={0.24}
                emissive={isActive ? accentColor : "#000000"}
                emissiveIntensity={isActive ? (isLight ? 0.35 : 0.75) : 0}
              />
            </mesh>

            {/* Subtle halo ring for active node */}
            {isActive && (
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.32, 0.35, 32]} />
                <meshBasicMaterial
                  color={accentColor}
                  side={THREE.DoubleSide}
                  transparent
                  opacity={0.75}
                />
              </mesh>
            )}

            <Html position={[0, 0.34, 0]} center>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(category.id);
                }}
                className={`cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] backdrop-blur-sm transition-all ${
                  isLight
                    ? isActive
                      ? "border-[#1D4ED8] bg-[#1D4ED8] text-white shadow-[0_8px_20px_-6px_rgba(29,78,216,0.55)]"
                      : "border-slate-900/15 bg-white/90 text-slate-700 hover:border-[#1D4ED8]/60 hover:text-[#1D4ED8]"
                    : isActive
                      ? "border-[#D98564] bg-[#D98564]/25 text-[#EAE7E0] shadow-[0_0_16px_rgba(217,133,100,0.45)]"
                      : "border-white/15 bg-[#080808]/80 text-[#A5A29D] hover:border-[#D98564]/60 hover:text-[#EAE7E0]"
                }`}
              >
                {category.short}
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

export default function TechNetwork3D({
  activeId,
  onSelect,
  motionEnabled,
  theme = "dark",
}: {
  activeId: string;
  onSelect: (id: string) => void;
  motionEnabled: boolean;
  theme?: "dark" | "light";
}) {
  const isLight = theme === "light";
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px 0px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <SceneErrorBoundary>
      <div ref={wrapperRef} className="h-full w-full">
        <Canvas
          frameloop={inView && motionEnabled ? "always" : "demand"}
          dpr={[1, 1.5]}
          performance={{ min: 0.5 }}
          camera={{ position: [0, 0, 6.2], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          style={{ background: "transparent" }}
        >
          <ambientLight intensity={isLight ? 0.7 : 0.45} />
          <directionalLight
            position={[4, 5, 5]}
            intensity={1.5}
            color={isLight ? "#FFFFFF" : "#EAE7E0"}
          />
          <pointLight
            position={[-4, -2, 2]}
            intensity={1.8}
            color={isLight ? "#3B82F6" : "#D98564"}
          />
          <Constellation
            activeId={activeId}
            onSelect={onSelect}
            motionEnabled={motionEnabled}
            isLight={isLight}
          />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
