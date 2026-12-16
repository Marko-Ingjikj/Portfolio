import { Technology } from "@/app/components/sections/Experience";
import { ProjectCard } from "@/app/components/ui/ProjectCard";

import {
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiFigma,
} from "react-icons/si";

const technologies: Technology[] = [
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Figma", icon: SiFigma, color: "#F24E1E" },
];

export default function Portfolio() {
  return (
    <section className="py-8 sm:py-12 space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-color-ink-primary tracking-tight">
          My Work
        </h1>

        <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-color-ink-secondary max-w-2xl leading-relaxed">
          A selection of products and interfaces I've contributed to throughout
          my professional experience.
        </p>
      </div>

      <ProjectCard
        title="Modeliks"
        description="A business planning and financial forecasting platform. I worked as a Frontend Developer, contributing to its frontend development, UI architecture, and performance."
        images={[
          "/images/projects/sc1.jpg",
          "/images/projects/sc2.jpg",
          "/images/projects/sc3.webp",
          "/images/projects/sc4.jpg",
        ]}
        technologies={technologies}
        contributions={[
          "Modernized legacy JavaScript class components into functional TypeScript components.",
          "Implemented responsive, pixel-perfect interfaces from Figma designs.",
          "Optimized website performance using Lighthouse and Core Web Vitals.",
          "Built reusable and maintainable UI components.",
          "Ensured cross-browser compatibility.",
        ]}
      />
    </section>
  );
}
