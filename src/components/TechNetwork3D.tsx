"use client";

import React, { Component, useMemo, useRef } from "react";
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
}: {
  activeId: string;
  onSelect: (id: string) => void;
  motionEnabled: boolean;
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
            color={isHighlighted ? "#D98564" : "#EAE7E0"}
            opacity={isHighlighted ? 0.65 : 0.14}
            transparent
            lineWidth={isHighlighted ? 1.4 : 0.7}
          />
        );
      })}

      {/* Category nodes */}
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
              scale={isActive ? 1.35 : 0.92}
            >
              <octahedronGeometry args={[0.18, 0]} />
              <meshStandardMaterial
                color={isActive ? "#D98564" : "#EAE7E0"}
                metalness={0.85}
                roughness={0.22}
                emissive={isActive ? "#D98564" : "#000000"}
                emissiveIntensity={isActive ? 0.75 : 0}
              />
            </mesh>

            {/* Subtle halo ring for active node */}
            {isActive && (
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.32, 0.35, 32]} />
                <meshBasicMaterial
                  color="#D98564"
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
                  isActive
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
}: {
  activeId: string;
  onSelect: (id: string) => void;
  motionEnabled: boolean;
}) {
  return (
    <SceneErrorBoundary>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 5, 5]} intensity={1.5} color="#EAE7E0" />
        <pointLight position={[-4, -2, 2]} intensity={1.8} color="#D98564" />
        <Constellation
          activeId={activeId}
          onSelect={onSelect}
          motionEnabled={motionEnabled}
        />
      </Canvas>
    </SceneErrorBoundary>
  );
}
