import { Hero } from "@/components/sections/Hero";
import { Timeline } from "@/components/sections/Timeline";
import { Projects } from "@/components/sections/Projects";
import { SkillsGrid } from "@/components/sections/SkillsGrid";
import { Contact } from "@/components/sections/Contact";
import { SocialDock } from "@/components/SocialDock";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <Timeline />
      <Projects />
      <SkillsGrid />
      <Contact />
      <SocialDock />
      {/* Bottom padding so the fixed dock never overlaps the contact form */}
      <div className="h-24" />
    </main>
  );
}
