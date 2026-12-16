import { ContactForm } from "@/app/components/sections/ContactForm";
import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section className="py-10 md:py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
        {/* Left column */}
        <div className="space-y-8">
          <div>
            <h1 className="text-2xl font-bold mb-4">About Marko</h1>

            <p className="text-sm leading-relaxed text-color-ink-secondary max-w-lg">
              I'm a dedicated Frontend Developer focused on performance,
              accessibility, and pixel-perfect design. I enjoy creating modern,
              responsive, and user-friendly web applications.
            </p>
          </div>

          <div className="border-t border-color-border pt-6">
            <h2 className="text-xl font-semibold mb-4">Education</h2>

            <div className="space-y-2">
              <p className="text-sm font-medium">Diploma in Programming</p>

              <p className="text-sm text-color-ink-secondary">
                Seavus Education
              </p>

              <p className="text-sm text-color-ink-secondary">
                OSTU Naće Bugjoni
              </p>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="rounded-xl border border-color-border bg-color-surface p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-5">Get in Touch</h2>

          <div className="bg-color-accent/10 border-l-4 border-color-accent p-3 rounded-r-md mb-5">
            <p className="text-sm font-semibold text-color-accent">
              Let's build together.
            </p>
          </div>

          <div className="space-y-4 text-sm">
            <div>
              <p className="font-semibold mb-1">Email</p>
              <a
                href="mailto:YOUR_EMAIL@example.com"
                className="text-color-ink-secondary hover:text-color-accent transition-colors">
                YOUR_EMAIL@example.com
              </a>
            </div>

            <div>
              <p className="font-semibold mb-1">Phone</p>
              <a
                href="tel:+389XXXXXXXX"
                className="text-color-ink-secondary hover:text-color-accent transition-colors">
                +389 XX XXX XXX
              </a>
            </div>

            <div>
              <p className="font-semibold mb-1">Location</p>
              <p className="text-color-ink-secondary">North Macedonia</p>
            </div>

            <div>
              <p className="font-semibold mb-2">Social Links</p>

              <div className="space-y-2">
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-color-ink-secondary hover:text-color-accent transition-colors">
                  <Linkedin size={16} />
                  LinkedIn
                </a>

                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-color-ink-secondary hover:text-color-accent transition-colors">
                  <Github size={16} />
                  GitHub
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-color-border my-5" />

          <div>
            <h3 className="text-sm font-semibold mb-3">Contact Form</h3>

            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
