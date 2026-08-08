"use client";

import { motion } from "framer-motion";
import { TiltCard } from "@/components/ui/TiltCard";

interface TimelineEntry {
  period: string;
  title: string;
  org: string;
  points: string[];
}

const ENTRIES: TimelineEntry[] = [
  {
    period: "2026",
    title: "BCA Graduate — Backend Focus",
    org: "Bengaluru, India",
    points: [
      "Completed a Bachelor of Computer Applications with an emphasis on database systems and server-side development.",
      "Built full data-driven applications end to end, from schema design to a working UI.",
    ],
  },
  {
    period: "2025",
    title: "Banking Management System",
    org: "Academic Project",
    points: [
      "Designed a relational schema in MySQL to model accounts, transactions, and customer records.",
      "Implemented core banking logic in Java with an emphasis on data integrity and validation.",
    ],
  },
  {
    period: "2024",
    title: "Student Management System",
    org: "Academic Project",
    points: [
      "Built a CRUD-driven system for managing student records with a normalized MySQL backend.",
      "Focused on clean, testable Java logic separating data access from business rules.",
    ],
  },
];

export function Timeline() {
  return (
    <section id="about" className="relative mx-auto max-w-4xl px-6 py-32">
      <SectionHeading
        eyebrow="Trajectory"
        title="About &amp; Experience"
        description="A short path so far, each step adding a layer to how I build backend systems."
      />

      <div className="relative mt-16 border-l border-white/10 pl-8 md:pl-12">
        {ENTRIES.map((entry, i) => (
          <motion.div
            key={entry.title}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-12 last:mb-0"
          >
            <span className="absolute -left-[41px] top-2 h-3 w-3 rounded-full bg-accent shadow-glow md:-left-[57px]" />
            <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-accent">
              {entry.period}
            </span>
            <TiltCard tiltStrength={4} className="p-6 md:p-8">
              <h3 className="font-display text-xl font-semibold text-white">
                {entry.title}
              </h3>
              <p className="mt-1 text-sm text-muted">{entry.org}</p>
              <ul className="mt-4 space-y-2">
                {entry.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm text-white/80">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {point}
                  </li>
                ))}
              </ul>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="max-w-2xl"
    >
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-accent">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-muted">{description}</p>
      )}
    </motion.div>
  );
}
