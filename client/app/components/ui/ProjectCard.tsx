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
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 p-3 sm:p-4">
        {images.map((image, index) => (
          <div
            key={image}
            className="relative aspect-video overflow-hidden rounded-lg bg-color-bg border border-color-border drop-shadow-xs drop-shadow-color-link">
            <Image
              src={image}
              alt={`${title} screenshot ${index + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
              priority={index < 2}
            />
          </div>
        ))}
      </div>

      <div className="p-4 sm:p-6 pt-2 sm:pt-2.5 space-y-4 sm:space-y-5">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-color-ink-primary">
            {title}
          </h2>
          <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-color-ink-secondary leading-relaxed">
            {description}
          </p>
        </div>

        <div>
          <h3 className="text-xs sm:text-sm font-semibold mb-2 text-color-ink-primary">
            Technologies
          </h3>

          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {technologies.map(({ name, icon, color }) => (
              <TechBadge key={name} name={name} icon={icon} color={color} />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs sm:text-sm font-semibold mb-2 text-color-ink-primary">
            My Contributions
          </h3>

          <ul className="list-disc pl-4 sm:pl-5 space-y-1.5 text-xs sm:text-sm text-color-ink-secondary leading-relaxed">
            {contributions.map((contribution) => (
              <li key={contribution}>{contribution}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
