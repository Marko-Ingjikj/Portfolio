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
    <section id="experience" className="py-8 sm:py-12">
      <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">
        Work Experience
      </h2>

      <div className="rounded-xl border border-color-border bg-color-surface p-4 sm:p-6">
        <div className="flex flex-col gap-1.5">
          <h3 className="text-base sm:text-lg font-semibold text-color-ink-primary">
            Frontend Developer
          </h3>
          <Link
            href="https://www.modeliks.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex self-start">
            <span className="text-color-link font-medium hover:underline text-sm sm:text-base">
              Modeliks.com
            </span>
          </Link>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-color-ink-secondary mt-1">
            <span>Skopje, Macedonia · Remote</span>
            <span className="hidden xs:inline text-color-border">|</span>
            <span>Oct 2023 - Oct 2026</span>
          </div>
        </div>

        <div className="mt-5">
          <h4 className="text-xs sm:text-sm font-semibold mb-2 text-color-ink-primary">
            Key Highlights
          </h4>

          <ul className="list-disc pl-4 sm:pl-5 space-y-1.5 text-xs sm:text-sm text-color-ink-secondary leading-relaxed">
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>

        <div className="mt-5">
          <h4 className="text-xs sm:text-sm font-semibold mb-3 text-color-ink-primary">
            Tech Stack
          </h4>

          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {technologies.map(({ name, icon, color }) => (
              <TechBadge key={name} name={name} icon={icon} color={color} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
