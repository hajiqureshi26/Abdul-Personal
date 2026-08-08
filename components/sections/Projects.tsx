"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { TiltCard } from "@/components/ui/TiltCard";
import { SectionHeading } from "@/components/sections/Timeline";

interface Project {
  title: string;
  impact: string;
  stack: string[];
  demo?: string;
  repo?: string;
}

const PROJECTS: Project[] = [
  {
    title: "Banking Management System",
    impact:
      "A relational banking core handling accounts, transfers, and transaction history with strict data integrity constraints.",
    stack: ["Java", "MySQL", "JDBC", "OOP"],
    repo: "#",
  },
  {
    title: "Student Management System",
    impact:
      "A CRUD application for academic records with a normalized schema and a clean separation between data access and business logic.",
    stack: ["Java", "MySQL", "HTML", "CSS"],
    repo: "#",
  },
  {
    title: "API Test Suite",
    impact:
      "A Postman-driven collection validating REST endpoint contracts, edge cases, and response schemas before deployment.",
    stack: ["Postman", "REST", "JavaScript"],
    repo: "#",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-32">
      <SectionHeading
        eyebrow="Selected Work"
        title="Featured Projects"
        description="Systems I've built from the schema up — where the interesting problems live below the UI."
      />

      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <TiltCard className="flex h-full flex-col p-6">
              <h3 className="font-display text-lg font-semibold text-white">
                {project.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-white/75">
                {project.impact}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-4 border-t border-white/10 pt-4">
                {project.demo && (
                  <a
                    href={project.demo}
                    className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-white"
                  >
                    Live demo <ArrowUpRight size={14} />
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    className="inline-flex items-center gap-1 text-sm font-medium text-white/70 transition-colors hover:text-white"
                  >
                    <GithubIcon className="h-3.5 w-3.5" /> Source
                  </a>
                )}
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
