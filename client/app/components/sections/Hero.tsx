import { Button } from "@/app/components/ui/Button";

export function Hero() {
  return (
    <section id="home" className="min-h-[70vh] flex flex-col">
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
        Marko Ingjikj
        <br />
        Frontend Developer
      </h1>

      <p className="mt-6 max-w-2xl text-lg text-color-ink-secondary">
        Frontend Developer with 3+ years of experience building modern,
        responsive and high-performance web applications using React &
        Typescript
      </p>

      <div className="flex gap-4 mt-8">
        <Button variant="primary">View Projects</Button>
        <Button variant="secondary"> Contact Me</Button>
      </div>
    </section>
  );
}
