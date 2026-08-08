"use client";

import { useRef } from "react";
import { Mail } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/icons";

const LINKS = [
  { icon: GithubIcon, label: "GitHub", href: "https://github.com/hajiqureshi26" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://www.linkedin.com/in/abdul-rahman-qureshi-0444672a8?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
  { icon: XIcon, label: "X", href: "https://x.com/HajiQureshi26" },
  { icon: Mail, label: "Email", href: "hajiqureshi8886@gmail.com" },
];

function DockIcon({
  icon: Icon,
  label,
  href,
  mouseX,
}: {
  icon: React.ElementType;
  label: string;
  href: string;
  mouseX: ReturnType<typeof useMotionValue<number>>;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  // Distance between the cursor and THIS icon's center, in dock-relative px.
  const distance = useTransform(mouseX, (val) => {
    if (val === Infinity || !ref.current) return Infinity;
    const iconCenter = ref.current.offsetLeft + ref.current.offsetWidth / 2;
    return val - iconCenter;
  });

  const size = useTransform(distance, [-100, 0, 100], [40, 62, 40]);
  const springSize = useSpring(size, { stiffness: 300, damping: 20, mass: 0.6 });

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      style={{ width: springSize, height: springSize }}
      className="group relative flex items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-colors hover:text-accent hover:border-accent/40"
    >
      <Icon className="h-1/2 w-1/2" />
      <span className="pointer-events-none absolute -top-9 rounded-md bg-black/80 px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
        {label}
      </span>
    </motion.a>
  );
}

export function SocialDock() {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, type: "spring", stiffness: 200, damping: 20 }}
      className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2"
    >
      <div
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          mouseX.set(e.clientX - rect.left);
        }}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="glass flex items-end gap-3 rounded-full px-5 py-3 shadow-glow"
      >
        {LINKS.map((link) => (
          <DockIcon key={link.label} mouseX={mouseX} {...link} />
        ))}
      </div>
    </motion.div>
  );
}
