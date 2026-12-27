"use client";

import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function LiquidSculpture({
  pointer,
  scrollRef,
  motionEnabled,
  isLight,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
  motionEnabled: boolean;
  isLight: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const mesh = meshRef.current;
    const ring = ringRef.current;

    if (mesh) {
      if (motionEnabled) {
        mesh.rotation.y += dt * 0.14;
        mesh.rotation.x = THREE.MathUtils.lerp(
          mesh.rotation.x,
          pointer.current.y * 0.32 + scrollRef.current * 0.85,
          0.045
        );
        mesh.rotation.z = THREE.MathUtils.lerp(
          mesh.rotation.z,
          pointer.current.x * -0.22,
          0.04
        );
        mesh.position.y = THREE.MathUtils.lerp(
          mesh.position.y,
          -scrollRef.current * 1.15,
          0.06
        );
      } else {
        mesh.rotation.set(0.35, state.clock.elapsedTime * 0 + 0.5, 0.1);
      }
    }

    if (ring && motionEnabled) {
      ring.rotation.z -= dt * 0.08;
      ring.rotation.x = THREE.MathUtils.lerp(
        ring.rotation.x,
        1.1 + pointer.current.y * 0.18,
        0.04
      );
      ring.rotation.y = THREE.MathUtils.lerp(
        ring.rotation.y,
        pointer.current.x * 0.25,
        0.04
      );
    }
  });

  return (
    <Float
      speed={motionEnabled ? 1.4 : 0}
      rotationIntensity={motionEnabled ? 0.18 : 0}
      floatIntensity={motionEnabled ? 0.32 : 0}
    >
      <group scale={1.12} position={[0, 0.05, -0.6]}>
        {/* Primary liquid chrome twisted torus knot (optimized tessellation) */}
        <mesh ref={meshRef} castShadow receiveShadow>
          <torusKnotGeometry args={[1.65, 0.34, 96, 18, 2, 3]} />
          <meshPhysicalMaterial
            color={isLight ? "#DCE6F2" : "#202022"}
            metalness={isLight ? 0.65 : 0.96}
            roughness={isLight ? 0.24 : 0.14}
            clearcoat={1}
            clearcoatRoughness={0.08}
            iridescence={isLight ? 0.15 : 0.25}
            iridescenceIOR={1.35}
            envMapIntensity={isLight ? 1.2 : 1.6}
          />
        </mesh>

        {/* Razor-thin accent orbital ring */}
        <mesh ref={ringRef} rotation={[1.1, 0.3, 0]}>
          <torusGeometry args={[2.65, 0.012, 12, 96]} />
          <meshStandardMaterial
            color={isLight ? "#1D4ED8" : "#D98564"}
            metalness={0.85}
            roughness={0.22}
            emissive={isLight ? "#2563EB" : "#D98564"}
            emissiveIntensity={isLight ? 0.25 : 0.45}
          />
        </mesh>
      </group>
    </Float>
  );
}

function AmbientParticles({
  count,
  pointer,
  motionEnabled,
  isLight,
}: {
  count: number;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  motionEnabled: boolean;
  isLight: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current || !motionEnabled) return;
    const dt = Math.min(delta, 0.05);
    pointsRef.current.rotation.y += dt * 0.016;
    pointsRef.current.position.x = THREE.MathUtils.lerp(
      pointsRef.current.position.x,
      pointer.current.x * 0.28,
      0.03
    );
    pointsRef.current.position.y = THREE.MathUtils.lerp(
      pointsRef.current.position.y,
      pointer.current.y * 0.18,
      0.03
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color={isLight ? "#2563EB" : "#EAE7E0"}
        size={0.022}
        transparent
        opacity={isLight ? 0.32 : 0.42}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function HeroScene({
  motionEnabled,
  theme = "dark",
}: {
  motionEnabled: boolean;
  theme?: "dark" | "light";
}) {
  const isLight = theme === "light";
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const [particleCount, setParticleCount] = useState(140);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    setParticleCount(isMobile ? 60 : 140);

    const onVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);

    // Pause WebGL render loop automatically when Hero scrolls off-screen
    const el = wrapperRef.current;
    let observer: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.01 }
      );
      observer.observe(el);
    }

    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onScroll = () => {
      scrollRef.current = Math.min(
        1,
        Math.max(0, window.scrollY / (window.innerHeight * 1.1))
      );
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <CanvasErrorBoundary>
      <div
        ref={wrapperRef}
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
      >
        <Canvas
          frameloop={inView && tabVisible && motionEnabled ? "always" : "demand"}
          dpr={[1, 1.5]}
          performance={{ min: 0.5 }}
          camera={{ position: [0, 0, 6.2], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          style={{ background: "transparent" }}
        >
          <ambientLight intensity={isLight ? 0.65 : 0.25} />
          <directionalLight
            position={[4, 4, 5]}
            intensity={isLight ? 1.4 : 1.6}
            color={isLight ? "#FFFFFF" : "#EAE7E0"}
          />
          <directionalLight
            position={[-5, -2, 3]}
            intensity={isLight ? 1.5 : 2.2}
            color={isLight ? "#3B82F6" : "#D98564"}
          />
          <pointLight
            position={[0, 3, -1]}
            intensity={1.6}
            color={isLight ? "#BAE6FD" : "#9BA8B4"}
          />

          {/* Procedural studio lightformers - zero external HDR fetch */}
          <Environment resolution={128} frames={1}>
            <Lightformer
              form="ring"
              intensity={2.2}
              color={isLight ? "#FFFFFF" : "#EAE7E0"}
              position={[0, 6, 2]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={10}
            />
            <Lightformer
              form="rect"
              intensity={isLight ? 2.4 : 3.2}
              color={isLight ? "#60A5FA" : "#D98564"}
              position={[-6, 1, 2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[8, 3, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.8}
              color={isLight ? "#CBD5E1" : "#6E8CA0"}
              position={[6, -1, 1]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[8, 3, 1]}
            />
          </Environment>

          <LiquidSculpture
            pointer={pointer}
            scrollRef={scrollRef}
            motionEnabled={motionEnabled}
            isLight={isLight}
          />
          <AmbientParticles
            count={particleCount}
            pointer={pointer}
            motionEnabled={motionEnabled}
            isLight={isLight}
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
