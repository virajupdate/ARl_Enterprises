"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PerspectiveCamera } from "@react-three/drei";
import { useScroll, useTransform, type MotionValue } from "framer-motion";
import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * A stylised CT scanner rendered from primitives (no external glTF).
 * As you scroll, the outer casing "explodes" into components — very Apple-style.
 */
function Scanner({
  explode,
  spin,
  paused,
}: {
  explode: MotionValue<number>;
  spin: MotionValue<number>;
  paused: React.RefObject<boolean>;
}) {
  const group = useRef<THREE.Group>(null);
  const outer = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);
  const detector = useRef<THREE.Mesh>(null);
  const bed = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (paused.current) return;
    if (!group.current) return;
    // Clamp delta to avoid huge jumps after tab was hidden.
    const dt = Math.min(delta, 1 / 30);
    group.current.rotation.y += dt * 0.15 + spin.get() * 0.02;
    const e = explode.get();
    if (outer.current) outer.current.position.z = -e * 1.2;
    if (inner.current) inner.current.position.z = e * 0.8;
    if (detector.current) detector.current.position.y = e * 0.9;
    if (bed.current) bed.current.position.x = -e * 1.4;
  });

  const bore = 1.2;
  const casing = 2.1;

  return (
    <group ref={group}>
      {/* Outer casing */}
      <mesh ref={outer} castShadow receiveShadow>
        <torusGeometry args={[casing, 0.55, 48, 96]} />
        <meshPhysicalMaterial
          color="#f4f7fb"
          metalness={0.4}
          roughness={0.25}
          clearcoat={1}
          clearcoatRoughness={0.15}
        />
      </mesh>

      {/* Inner gantry ring */}
      <mesh ref={inner}>
        <torusGeometry args={[bore + 0.35, 0.15, 32, 96]} />
        <meshStandardMaterial color="#1c6cff" emissive="#1c6cff" emissiveIntensity={0.35} metalness={0.6} roughness={0.2} />
      </mesh>

      {/* Detector ring (pulsing blue) */}
      <mesh ref={detector}>
        <torusGeometry args={[bore + 0.05, 0.06, 24, 96]} />
        <meshStandardMaterial color="#7fb3ff" emissive="#3e86ff" emissiveIntensity={0.8} />
      </mesh>

      {/* Patient bed */}
      <mesh ref={bed} position={[0, -0.9, 0]}>
        <boxGeometry args={[4.2, 0.12, 0.9]} />
        <meshStandardMaterial color="#eaeff5" metalness={0.2} roughness={0.6} />
      </mesh>
      <mesh position={[0, -1.1, 0]}>
        <boxGeometry args={[0.5, 0.4, 0.7]} />
        <meshStandardMaterial color="#cfd8e3" metalness={0.2} roughness={0.6} />
      </mesh>

      {/* Pulsing accent lights */}
      {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((a, i) => (
        <mesh key={i} position={[Math.cos(a) * (casing + 0.05), Math.sin(a) * (casing + 0.05), 0]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial color="#3e86ff" emissive="#3e86ff" emissiveIntensity={2} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Feature-detect WebGL2 before spinning up the Canvas — some devices, headless
 * browsers, and remote-desktop sessions have it disabled. Also respect
 * `Save-Data` and `prefers-reduced-motion`.
 */
function canUseWebGL(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return false;
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") ??
      c.getContext("webgl") ??
      c.getContext("experimental-webgl")) as WebGLRenderingContext | null;
    if (!gl) return false;
    const loseCtx = (gl as WebGLRenderingContext & { getExtension: (n: string) => unknown }).getExtension?.(
      "WEBGL_lose_context"
    ) as { loseContext?: () => void } | null;
    loseCtx?.loseContext?.();
    return true;
  } catch {
    return false;
  }
}

export function HeroScanner({
  scrollRef,
}: {
  scrollRef: React.RefObject<HTMLDivElement | null>;
}) {
  const { scrollYProgress } = useScroll({
    target: scrollRef as React.RefObject<HTMLElement>,
    offset: ["start start", "end start"],
  });
  const explode = useTransform(scrollYProgress, [0, 1], [0, 1.4]);
  const spin = useTransform(scrollYProgress, [0, 1], [0, 2]);

  const [ok, setOk] = useState<boolean | null>(null);
  const pausedRef = useRef(false);
  const offscreenRef = useRef(false);
  const [dpr, setDpr] = useState<[number, number]>([1, 1.5]);

  useEffect(() => {
    setOk(canUseWebGL());

    // Pause rendering when the tab is hidden — saves GPU + battery.
    const onVis = () => {
      pausedRef.current = document.hidden || offscreenRef.current;
    };
    document.addEventListener("visibilitychange", onVis);

    // Pause rendering when the hero is scrolled fully off-screen.
    const target = scrollRef.current;
    let io: IntersectionObserver | null = null;
    if (target && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        ([entry]) => {
          offscreenRef.current = !entry?.isIntersecting;
          pausedRef.current = document.hidden || offscreenRef.current;
        },
        { threshold: 0, rootMargin: "64px" }
      );
      io.observe(target);
    }

    // Downshift DPR on low-memory / low-cpu devices.
    const nav = navigator as Navigator & {
      deviceMemory?: number;
      hardwareConcurrency?: number;
    };
    const lowEnd =
      (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4) ||
      (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4);
    if (lowEnd) setDpr([1, 1]);

    return () => {
      document.removeEventListener("visibilitychange", onVis);
      io?.disconnect();
    };
  }, [scrollRef]);

  if (ok === false) {
    // Graceful degradation — the SVG particle field in Hero.tsx remains as backdrop.
    return null;
  }
  if (ok === null) return null;

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0.6, 6.2], fov: 42 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        // Recover cheaply on context loss (Chrome will fire it under memory pressure).
        preserveDrawingBuffer: false,
        failIfMajorPerformanceCaveat: false,
      }}
      // Only render when a frame is invalidated OR internal loop schedules one.
      frameloop="always"
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        const canvas = gl.domElement;
        const onLost = (e: Event) => {
          e.preventDefault(); // Ask browser to attempt restore.
        };
        canvas.addEventListener("webglcontextlost", onLost);
      }}
      className="!absolute inset-0"
    >
      {/* No <color attach="background"> — the canvas stays transparent (gl.alpha
          is enabled) so the page's own light/dark background shows through and
          the hero text stays readable. */}
      <PerspectiveCamera makeDefault position={[0, 0.6, 6.2]} fov={42} />

      <ambientLight intensity={0.65} />
      <hemisphereLight args={["#dfe9f7", "#0b1220", 0.55]} />
      <directionalLight position={[4, 6, 4]} intensity={1.2} castShadow />
      <pointLight position={[-4, -2, 3]} intensity={0.8} color="#3e86ff" />

      <Suspense fallback={null}>
        <Float speed={1.6} rotationIntensity={0.15} floatIntensity={0.6}>
          <Scanner explode={explode} spin={spin} paused={pausedRef} />
        </Float>
      </Suspense>
    </Canvas>
  );
}
