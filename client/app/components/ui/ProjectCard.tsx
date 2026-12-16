import { Technology } from "@/app/components/sections/Experience";
import { TechBadge } from "@/app/components/ui/TechBadge";
import Image from "next/image";

interface ProjectCardProps {
  title: string;
  description: string;
  images: string[];
  technologies: Technology[];
  contributions: string[];
}

export function ProjectCard({
  title,
  description,
  images,
  technologies,
  contributions,
}: ProjectCardProps) {
  return (
    <article className="rounded-xl border border-color-border bg-color-surface overflow-hidden">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4">
        {images.map((image, index) => (
          <div
            key={image}
            className="relative aspect-video overflow-hidden rounded-lg bg-color-bg border border-color-border drop-shadow-xs drop-shadow-color-link">
            <Image
              src={image}
              alt={`${title} screenshot ${index + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
          </div>
        ))}
      </div>

      <div className="p-6 pt-2 space-y-5">
        <div>
          <h2 className="text-xl font-semibold">{title}</h2>
          <p className="mt-2 text-sm text-color-ink-secondary">{description}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-2">Technologies</h3>

          <div className="flex flex-wrap gap-2">
            {technologies.map(({ name, icon, color }) => (
              <TechBadge key={name} name={name} icon={icon} color={color} />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-2">My Contributions</h3>

          <ul className="list-disc pl-5 space-y-1 text-sm text-color-ink-secondary">
            {contributions.map((contribution) => (
              <li key={contribution}>{contribution}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
