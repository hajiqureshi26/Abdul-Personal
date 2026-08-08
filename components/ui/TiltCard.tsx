"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  /** Max tilt rotation in degrees. Keep subtle for a "luxury" feel. */
  tiltStrength?: number;
  glowColor?: "cyan" | "amber";
}

/**
 * Glassmorphic card that tilts in 3D toward the cursor and lifts on hover.
 * Rotation uses spring physics so it settles with weight, not snaps.
 */
export function TiltCard({
  children,
  className,
  tiltStrength = 10,
  glowColor = "cyan",
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 150, damping: 18, mass: 0.6 };
  const rotateX = useSpring(
    useTransform(mouseY, [0, 1], [tiltStrength, -tiltStrength]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(mouseX, [0, 1], [-tiltStrength, tiltStrength]),
    springConfig
  );
  const scale = useSpring(1, springConfig);
  const glowOpacity = useSpring(0, { stiffness: 120, damping: 20 });
  const glowX = useTransform(mouseX, [0, 1], ["0%", "100%"]);
  const glowY = useTransform(mouseY, [0, 1], ["0%", "100%"]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }

  function handleEnter() {
    scale.set(1.02);
    glowOpacity.set(1);
  }

  function handleLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
    scale.set(1);
    glowOpacity.set(0);
  }

  const glow =
    glowColor === "cyan"
      ? "rgba(126,241,255,0.16)"
      : "rgba(245,185,113,0.16)";

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        scale,
        transformPerspective: 900,
      }}
      className={cn(
        "glass relative overflow-hidden rounded-2xl transition-shadow duration-300",
        "hover:shadow-glow",
        className
      )}
    >
      {/* cursor-following radial highlight, simulates depth lighting */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: glowOpacity,
          background: useTransform(
            [glowX, glowY],
            ([x, y]) => `radial-gradient(280px circle at ${x} ${y}, ${glow}, transparent 70%)`
          ),
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
