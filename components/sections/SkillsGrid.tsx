"use client";

import { motion } from "framer-motion";
import { Database, Server, GitBranch, TestTube2 } from "lucide-react";
import { TiltCard } from "@/components/ui/TiltCard";
import { SectionHeading } from "@/components/sections/Timeline";

interface SkillCategory {
  icon: React.ElementType;
  category: string;
  skills: { name: string; detail: string }[];
}

const CATEGORIES: SkillCategory[] = [
  {
    icon: Server,
    category: "Backend",
    skills: [
      {
        name: "Java",
        detail: "Core language for building reliable, testable business logic.",
      },
      {
        name: "REST APIs",
        detail: "Designing endpoints that stay predictable as they scale.",
      },
    ],
  },
  {
    icon: Database,
    category: "Data",
    skills: [
      {
        name: "MySQL",
        detail: "Schema design and query tuning for data integrity under load.",
      },
      {
        name: "SQL",
        detail: "Writing queries that stay fast as tables grow.",
      },
    ],
  },
  {
    icon: TestTube2,
    category: "Quality",
    skills: [
      {
        name: "Postman",
        detail: "Validating API contracts and catching regressions before release.",
      },
      {
        name: "API Testing",
        detail: "Covering edge cases so integrations don't break downstream.",
      },
    ],
  },
  {
    icon: GitBranch,
    category: "Tooling",
    skills: [
      {
        name: "Git / GitHub",
        detail: "Clean commit history and branching that keeps teams unblocked.",
      },
      {
        name: "HTML / CSS / JS",
        detail: "Enough front-end fluency to ship a full feature, not just an API.",
      },
    ],
  },
];

export function SkillsGrid() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-32">
      <SectionHeading
        eyebrow="Toolkit"
        title="Skills &amp; Expertise"
        description="What I reach for, and why it matters once code has to survive real traffic."
      />

      <div className="mt-16 grid gap-6 sm:grid-cols-2">
        {CATEGORIES.map((cat, i) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
          >
            <TiltCard tiltStrength={5} className="h-full p-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <cat.icon size={18} />
                </span>
                <h3 className="font-display text-lg font-semibold text-white">
                  {cat.category}
                </h3>
              </div>

              <div className="space-y-4">
                {cat.skills.map((s) => (
                  <div key={s.name}>
                    <p className="text-sm font-semibold text-white">{s.name}</p>
                    <p className="mt-0.5 text-sm text-muted">{s.detail}</p>
                  </div>
                ))}
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
