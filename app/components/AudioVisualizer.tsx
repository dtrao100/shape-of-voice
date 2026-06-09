"use client";

import {
  motion,
  useAnimationFrame,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

type VisualizerState = "idle" | "generating" | "playing";

interface AudioVisualizerProps {
  state: VisualizerState;
}

const WIDTH = 400;
const HEIGHT = 280;

const LAYERS = [
  {
    centerY: 148,
    frequency: 2.2,
    phase: 0,
    thickness: 52,
    opacity: 0.14,
    gradient: "waveGrad0",
    speed: 0.55,
    ampScale: 0.85,
  },
  {
    centerY: 138,
    frequency: 2.8,
    phase: 1.4,
    thickness: 44,
    opacity: 0.22,
    gradient: "waveGrad1",
    speed: 0.75,
    ampScale: 1,
  },
  {
    centerY: 128,
    frequency: 3.4,
    phase: 2.6,
    thickness: 36,
    opacity: 0.38,
    gradient: "waveGrad2",
    speed: 0.95,
    ampScale: 1.15,
  },
  {
    centerY: 118,
    frequency: 4,
    phase: 4.1,
    thickness: 28,
    opacity: 0.55,
    gradient: "waveGrad3",
    speed: 1.15,
    ampScale: 1.3,
  },
] as const;

function createRibbonPath(
  centerY: number,
  time: number,
  amplitude: number,
  frequency: number,
  phase: number,
  thickness: number,
  ampScale: number,
): string {
  const steps = 72;
  const amp = amplitude * ampScale;
  const top: string[] = [];
  const bottom: string[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = t * WIDTH;
    const wave =
      Math.sin(t * frequency * Math.PI * 2 + phase + time) * amp +
      Math.sin(t * frequency * 1.6 * Math.PI * 2 + phase * 1.2 + time * 0.65) *
        amp *
        0.38 +
      Math.sin(t * frequency * 0.55 * Math.PI * 2 + phase * 0.7 + time * 1.1) *
        amp *
        0.22;

    top.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${(centerY + wave - thickness / 2).toFixed(1)}`);
  }

  for (let i = steps; i >= 0; i--) {
    const t = i / steps;
    const x = t * WIDTH;
    const wave =
      Math.sin(t * frequency * Math.PI * 2 + phase + time + 0.6) * amp * 0.9 +
      Math.sin(t * frequency * 1.4 * Math.PI * 2 + phase + time * 0.55) * amp * 0.32;

    bottom.push(`L ${x.toFixed(1)} ${(centerY + wave + thickness / 2).toFixed(1)}`);
  }

  return `${top.join(" ")} ${bottom.join(" ")} Z`;
}

export default function AudioVisualizer({ state }: AudioVisualizerProps) {
  const timeRef = useRef(0);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);

  const targetAmplitude =
    state === "generating" ? 38 : state === "playing" ? 24 : 10;

  const targetSpeed =
    state === "generating" ? 2.8 : state === "playing" ? 1.6 : 0.7;

  const amplitude = useSpring(targetAmplitude, {
    stiffness: state === "generating" ? 120 : 50,
    damping: state === "generating" ? 14 : 22,
    mass: 0.8,
  });

  const speedMultiplier = useSpring(targetSpeed, {
    stiffness: 80,
    damping: 20,
  });

  const glowOpacity = useTransform(amplitude, [10, 38], [0.15, 0.45]);
  const glowScale = useTransform(amplitude, [10, 38], [1, 1.18]);

  useAnimationFrame((_, delta) => {
    timeRef.current += delta * 0.001 * speedMultiplier.get();
    const amp = amplitude.get();

    LAYERS.forEach((layer, i) => {
      const path = pathRefs.current[i];
      if (!path) return;

      path.setAttribute(
        "d",
        createRibbonPath(
          layer.centerY,
          timeRef.current * layer.speed,
          amp,
          layer.frequency,
          layer.phase,
          layer.thickness,
          layer.ampScale,
        ),
      );
    });
  });

  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <motion.div
        className="relative overflow-hidden rounded-3xl"
        style={{
          aspectRatio: `${WIDTH} / ${HEIGHT}`,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.015) 0%, transparent 50%, rgba(45,212,191,0.02) 100%)",
          border: "1px solid rgba(255,255,255,0.04)",
        }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: glowOpacity,
            scale: glowScale,
            background:
              "radial-gradient(ellipse 70% 50% at 50% 55%, rgba(45,212,191,0.18) 0%, rgba(129,140,248,0.08) 45%, transparent 70%)",
          }}
        />

        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="relative h-full w-full"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden
        >
          <defs>
            <filter id="waveBlur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>

            <linearGradient id="waveGrad0" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#0d9488" stopOpacity="0" />
              <stop offset="25%" stopColor="#14b8a6" stopOpacity="0.6" />
              <stop offset="75%" stopColor="#2dd4bf" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#0d9488" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="waveGrad1" x1="0%" y1="40%" x2="100%" y2="60%">
              <stop offset="0%" stopColor="#0891b2" stopOpacity="0" />
              <stop offset="30%" stopColor="#22d3ee" stopOpacity="0.7" />
              <stop offset="70%" stopColor="#2dd4bf" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#0891b2" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="waveGrad2" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0" />
              <stop offset="35%" stopColor="#818cf8" stopOpacity="0.75" />
              <stop offset="65%" stopColor="#2dd4bf" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="waveGrad3" x1="0%" y1="45%" x2="100%" y2="55%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="40%" stopColor="#5eead4" stopOpacity="0.9" />
              <stop offset="60%" stopColor="#a5f3fc" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g filter="url(#waveBlur)">
            {LAYERS.map((layer, i) => (
              <motion.path
                key={layer.gradient}
                ref={(el) => {
                  pathRefs.current[i] = el;
                }}
                fill={`url(#${layer.gradient})`}
                initial={{ opacity: 0 }}
                animate={{ opacity: layer.opacity }}
                transition={{ duration: 0.8, delay: i * 0.08 }}
                style={{ mixBlendMode: "screen" }}
              />
            ))}
          </g>
        </svg>

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, var(--bg-deep) 0%, transparent 12%, transparent 88%, var(--bg-deep) 100%)",
          }}
        />
      </motion.div>
    </div>
  );
}
