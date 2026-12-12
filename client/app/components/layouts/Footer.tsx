import { AnimatedLink } from "@/app/components/ui/AnimatedLink";

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-color-surface border-color-border border-t text-portfolio-ink-muted">
      <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 text-sm">
          <span className="font-medium text-portfolio-ink-primary">
            © {currentYear} Marko Ingjikj
          </span>
          <span className="hidden sm:inline text-portfolio-border">|</span>
          <span className="text-xs text-portfolio-ink-muted">
            Kumanovo, Macedonia • Remote
          </span>
        </div>

        <div className="flex items-center gap-6 text-sm font-medium">
          <AnimatedLink href="mailto:ingjikjmarko2003@gmail.com" openInNewTab>
            Email
          </AnimatedLink>

          <AnimatedLink
            href="https://linkedin.com/in/marko-ingjikj-19631a272"
            openInNewTab>
            LinkedIn
          </AnimatedLink>

          <AnimatedLink href="https://github.com/Marko-Ingjikj" openInNewTab>
            GitHub
          </AnimatedLink>
        </div>
      </div>
    </footer>
  );
}
