import { TechBadge } from "@/app/components/ui/TechBadge";
import type { IconType } from "react-icons";

import {
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiFigma,
} from "react-icons/si";

import { FaUniversalAccess } from "react-icons/fa";
import { AnimatedLink } from "@/app/components/ui/AnimatedLink";
import Link from "next/link";

export interface Technology {
  name: string;
  icon: IconType;
  color?: string;
}

const highlights = [
  "Performance Optimization & Core Web Vitals",
  "Legacy JavaScript to TypeScript Migration",
  "Class Components to Functional Components Migration",
  "Design Systems & Reusable UI Components",
];

const technologies: Technology[] = [
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Figma", icon: SiFigma, color: "#F24E1E" },
  { name: "Accessibility", icon: FaUniversalAccess },
];

export function Experience() {
  return (
    <section id="experience" className="py-12">
      <h2 className="text-2xl font-semibold mb-6">Work Experience</h2>

      <div className="rounded-xl border border-color-border bg-color-surface p-6">
        <div className="flex flex-col gap-1">
          <h3 className="text-lg font-semibold">Frontend Developer</h3>
          <Link href="https://www.modeliks.com/" target="_blank">
            <span className="text-color-link">Modeliks.com</span>
          </Link>

          <p className="text-sm text-color-ink-secondary mt-1">
            Skopje, Macedonia · Remote
            <span className="mx-2">|</span>
            Oct 2023 - Oct 2026
          </p>
        </div>

        <div className="mt-5">
          <h4 className="text-sm font-semibold mb-2">Key Highlights</h4>

          <ul className="list-disc pl-5 space-y-1 text-sm text-color-ink-secondary">
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>

        <div className="mt-5">
          <h4 className="text-sm font-semibold mb-3">Tech Stack</h4>

          <div className="flex flex-wrap gap-2">
            {technologies.map(({ name, icon, color }) => (
              <TechBadge key={name} name={name} icon={icon} color={color} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
