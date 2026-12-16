import { ContactForm } from "@/app/components/sections/ContactForm";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-8 sm:py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
        <div className="space-y-6 sm:space-y-8">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-color-ink-primary">
              About Marko
            </h1>

            <p className="text-sm leading-relaxed text-color-ink-secondary max-w-lg">
              I'm a detailed Frontend Developer focused on performance,
              accessibility, and pixel-perfect design. I enjoy creating modern,
              responsive, and user-friendly web applications.
            </p>
          </div>

          <div className="border-t border-color-border pt-6">
            <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-color-ink-primary">
              Education
            </h2>

            <div className="space-y-2">
              <div>
                <p className="text-sm text-color-ink-secondary">
                  Diploma in Programming, Seavus Education
                </p>
              </div>

              <div>
                <p className="text-sm text-color-ink-secondary">
                  OSTU Naće Bugjoni
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-color-border bg-color-surface p-5 sm:p-6 shadow-sm">
          <h2 className="text-lg sm:text-xl font-semibold mb-4 text-color-ink-primary">
            Get in Touch
          </h2>

          <div className="bg-color-accent-soft rounded-md mb-5 flex gap-3 overflow-hidden">
            <div className="bg-color-accent-hover min-h-full w-1 flex-shrink-0"></div>
            <p className="text-sm font-bold text-color-accent-hover py-2 pr-3">
              Let's build together.
            </p>
          </div>

          <div className="space-y-4 text-sm">
            <div>
              <p className="font-semibold mb-1 text-color-ink-primary">Email</p>
              <a
                href="mailto:ingjikjmarko2003@gmail.com"
                className="text-color-ink-secondary hover:text-color-accent transition-colors block break-all">
                ingjikjmarko2003@gmail.com
              </a>
            </div>

            <div>
              <p className="font-semibold mb-1 text-color-ink-primary">Phone</p>
              <a
                href="tel:+38977910133"
                className="text-color-ink-secondary hover:text-color-accent transition-colors block">
                +389 77 910 133
              </a>
            </div>

            <div>
              <p className="font-semibold mb-1 text-color-ink-primary">
                Location
              </p>
              <p className="text-color-ink-secondary flex items-center gap-2">
                <span className="fi fi-mk"></span>
                Kumanovo, Macedonia · Remote
              </p>
            </div>

            <div>
              <p className="font-semibold mb-2 text-color-ink-primary">
                Social Links
              </p>
              <div className="flex flex-col gap-2">
                <a
                  href="https://www.linkedin.com/in/marko-ingjikj-19631a272/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-color-ink-secondary hover:text-color-accent transition-colors self-start">
                  <FaLinkedin
                    size={16}
                    color="#3178C6"
                    className="flex-shrink-0"
                  />
                  <span className="hover:text-color-link duration-150">
                    LinkedIn
                  </span>
                </a>

                <a
                  href="https://github.com/Marko-Ingjikj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-color-ink-secondary hover:text-color-accent transition-colors self-start">
                  <FaGithub size={16} className="flex-shrink-0" />
                  <span className="hover:text-color-link duration-150">
                    GitHub
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-color-border my-5" />

          <div>
            <h3 className="text-sm font-semibold mb-3 text-color-ink-primary">
              Contact Form
            </h3>

            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
