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
        <div className="flex h-full items-center justify-center font-mono text-xs text-ink-muted">
          3D network unavailable
        </div>
      );
    }
    return this.props.children;
  }
}

const CONNECTIONS: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 6],
  [1, 2],
  [2, 3],
  [2, 4],
  [2, 5],
  [3, 5],
  [4, 1],
  [5, 6],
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

  // Ensure cursor is always restored on unmount
  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current || !motionEnabled) return;
    const dt = Math.min(delta, 0.05);
    pointer.current.x = THREE.MathUtils.lerp(pointer.current.x, state.pointer.x, 0.05);
    pointer.current.y = THREE.MathUtils.lerp(pointer.current.y, state.pointer.y, 0.05);

    groupRef.current.rotation.y += dt * 0.08;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      pointer.current.y * 0.24,
      0.04
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -pointer.current.x * 0.1,
      0.04
    );
  });

  const accentColor = isLight ? "#1D4ED8" : "#D98564";
  const idleLineColor = isLight ? "#64748B" : "#A8A39B";

  return (
    <group ref={groupRef}>
      {CONNECTIONS.map(([a, b]) => {
        const isHighlighted = a === activeIndex || b === activeIndex;
        return (
          <Line
            key={`${a}-${b}`}
            points={[SKILL_CATEGORIES[a].position, SKILL_CATEGORIES[b].position]}
            color={isHighlighted ? accentColor : idleLineColor}
            opacity={isHighlighted ? 0.65 : isLight ? 0.22 : 0.16}
            transparent
            lineWidth={isHighlighted ? 1.4 : 0.75}
          />
        );
      })}

      {SKILL_CATEGORIES.map((category) => {
        const isActive = category.id === activeId;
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
              scale={isActive ? 1.25 : 0.9}
            >
              <octahedronGeometry args={[0.17, 0]} />
              <meshStandardMaterial
                color={isActive ? accentColor : isLight ? "#94A3B8" : "#EFECE6"}
                metalness={isLight ? 0.5 : 0.78}
                roughness={0.28}
                emissive={isActive ? accentColor : "#000000"}
                emissiveIntensity={isActive ? 0.22 : 0}
              />
            </mesh>

            {isActive && (
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.3, 0.33, 32]} />
                <meshBasicMaterial
                  color={accentColor}
                  side={THREE.DoubleSide}
                  transparent
                  opacity={0.65}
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
                className={`cursor-pointer whitespace-nowrap rounded-tag border px-2.5 py-0.5 font-mono text-xs transition-colors duration-fast ease-editorial ${
                  isActive
                    ? "border-accent bg-accent text-accent-ink"
                    : "border-hairline bg-surface/95 text-ink-secondary hover:border-hairline-strong hover:text-ink"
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
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const onVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);

    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return () => document.removeEventListener("visibilitychange", onVisibility);
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px 0px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer.disconnect();
    };
  }, []);

  return (
    <SceneErrorBoundary>
      <div
        ref={wrapperRef}
        role="region"
        aria-label="Interactive technology network"
        className="h-full w-full"
      >
        <Canvas
          frameloop={inView && tabVisible && motionEnabled ? "always" : "demand"}
          dpr={[1, 1.5]}
          performance={{ min: 0.5 }}
          camera={{ position: [0, 0, 6.4], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          style={{ background: "transparent" }}
        >
          <ambientLight intensity={isLight ? 0.72 : 0.48} />
          <directionalLight
            position={[4, 5, 5]}
            intensity={1.4}
            color={isLight ? "#FFFFFF" : "#EFECE6"}
          />
          <pointLight
            position={[-4, -2, 2]}
            intensity={1.4}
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
