import { Button } from "@/app/components/ui/Button";
import Link from "next/link";

export function Hero() {
  return (
    <section id="home" className="flex flex-col py-8 sm:py-12 md:py-16">
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] md:leading-tight text-color-ink-primary">
        Marko Ingjikj
        <br />
        Frontend Developer
      </h1>

      <p className="mt-5 sm:mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-color-ink-secondary leading-relaxed">
        Frontend Developer with 3+ years of experience building modern,
        responsive and high-performance web applications using React &
        TypeScript
      </p>

      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-7 sm:mt-8 w-full sm:w-auto">
        <Link href="/portfolio">
          <Button variant="primary" className="w-full sm:w-auto">
            View Projects
          </Button>
        </Link>
        <Link href="/contact">
          <Button variant="secondary" className="w-full sm:w-auto">
            Contact Me
          </Button>
        </Link>
      </div>
    </section>
  );
}
