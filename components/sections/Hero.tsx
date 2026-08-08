"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const SKILLS = [
  "Java",
  "MySQL",
  "REST APIs",
  "Postman",
  "Git / GitHub",
  "Ci/Cd pipelines",
  "Docker",
  "KUbernetes",
  "Terraform",
  "SQL Tuning",
  "API Testing",
  "AWS",
  "Cloud Computing",
  "Server management",
];

// Fixed layout positions (in %) so pills feel intentionally scattered,
// not randomly jittered on every render.
const LAYOUT = [
  { top: "8%", left: "6%" },
  { top: "18%", left: "62%" },
  { top: "4%", left: "40%" },
  { top: "34%", left: "18%" },
  { top: "58%", left: "4%" },
  { top: "70%", left: "48%" },
  { top: "12%", left: "82%" },
  { top: "46%", left: "72%" },
  { top: "82%", left: "22%" },
  { top: "62%", left: "88%" },
  { top: "36%", left: "50%" },
  { top: "86%", left: "68%" },
];

function FloatingPill({
  label,
  position,
  index,
  containerRef,
}: {
  label: string;
  position: { top: string; left: string };
  index: number
  containerRef: React.RefObject<HTMLDivElement |null>
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // Weightless spring: low stiffness + higher mass = slow, floaty settle.
  const springX = useSpring(x, { stiffness: 60, damping: 12, mass: 1.4 });
  const springY = useSpring(y, { stiffness: 60, damping: 12, mass: 1.4 });

  function handlePointerMove(e: React.PointerEvent) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    // Gentle repulsion field: pills drift away from wherever the cursor is
    // within the whole hero, proportionally to inverse distance.
    const pillRect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
    const px = pillRect.left + pillRect.width / 2;
    const py = pillRect.top + pillRect.height / 2;
    const distX = px - e.clientX;
    const distY = py - e.clientY;
    const dist = Math.max(Math.hypot(distX, distY), 1);
    const force = Math.min(2400 / (dist * dist), 1) * 26;
    x.set((distX / dist) * force);
    y.set((distY / dist) * force);
  }

  return (
    <motion.div
      className="absolute select-none"
      style={{ top: position.top, left: position.left, x: springX, y: springY }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6 + index * 0.05, type: "spring", stiffness: 120, damping: 14 }}
      onPointerMove={handlePointerMove}
    >
      <motion.div
        className="glass animate-drift rounded-full px-4 py-2 text-xs font-medium tracking-wide text-white/90 shadow-lg md:text-sm"
        style={{ animationDelay: `${index * 0.4}s` }}
        whileHover={{
          scale: 1.15,
          boxShadow: "0 0 30px -4px rgba(126,241,255,0.5)",
          borderColor: "rgba(126,241,255,0.6)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 15 }}
      >
        {label}
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const headline = "Backend engineer, built for scale.";
  const words = headline.split(" ");

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6"
    >
      <div className="ambient-glow" />

      {/* Anti-gravity skill field, fills the section behind/around the headline */}
      <div
        ref={containerRef}
        className="pointer-events-none absolute inset-0 md:pointer-events-auto"
      >
        {SKILLS.map((skill, i) => (
          <FloatingPill
            key={skill}
            label={skill}
            position={LAYOUT[i % LAYOUT.length]}
            index={i}
            containerRef={containerRef}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-accent"
        >
          Available for backend internships · Bengaluru
        </motion.p>

        <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
          {words.map((word, i) => (
            <motion.span
              key={i}
              className="mr-3 inline-block text-gradient"
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.7,
                delay: 0.15 + i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mx-auto mt-6 max-w-xl text-balance text-base text-muted md:text-lg"
        >
          I design and ship reliable APIs and data-driven systems — Java,
          MySQL, and clean architecture underneath every screen a user taps.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-bg shadow-glow"
          >
            View Projects
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{
              scale: 1.04,
              y: -2,
              borderColor: "rgba(126,241,255,0.6)",
            }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="glass rounded-full px-7 py-3 text-sm font-semibold text-white"
          >
            Contact Me
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
