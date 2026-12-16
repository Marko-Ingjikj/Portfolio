import { ContactForm } from "@/app/components/sections/ContactForm";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section className="py-10 md:py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
        <div className="space-y-8">
          <div>
            <h1 className="text-2xl font-bold mb-4">About Marko</h1>

            <p className="text-sm leading-relaxed text-color-ink-secondary max-w-lg">
              I'm a detailed Frontend Developer focused on performance,
              accessibility, and pixel-perfect design. I enjoy creating modern,
              responsive, and user-friendly web applications.
            </p>
          </div>

          <div className="border-t border-color-border pt-6">
            <h2 className="text-xl font-semibold mb-4">Education</h2>

            <div className="space-y-1">
              <p className="text-sm text-color-ink-secondary">
                Diploma in Programming,Seavus Education
              </p>

              <p className="text-sm text-color-ink-secondary">
                OSTU Naće Bugjoni
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-color-border bg-color-surface p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-5">Get in Touch</h2>

          <div className="bg-color-accent-soft rounded-md mb-5 flex gap-3 overflow-hidden">
            <div className="bg-color-accent-hover min-h-full w-1"></div>
            <p className="text-sm font-bold text-color-accent-hover my-2">
              Let's build together.
            </p>
          </div>

          <div className="space-y-4 text-sm">
            <div>
              <p className="font-semibold mb-1">Email</p>
              <a
                href="mailto:ingjikjmarko2003@gmail.com"
                className="text-color-ink-secondary hover:text-color-accent transition-colors">
                ingjikjmarko2003@gmail.com
              </a>
            </div>

            <div>
              <p className="font-semibold mb-1">Phone</p>
              <a
                href="tel:+38977910133"
                className="text-color-ink-secondary hover:text-color-accent transition-colors">
                +389 77 910 133
              </a>
            </div>

            <div>
              <p className="font-semibold mb-1">Location</p>

              <p className="text-color-ink-secondary flex items-center gap-2">
                <span className="fi fi-mk"></span>
                Macedonia
              </p>
            </div>

            <div>
              <p className="font-semibold mb-2">Social Links</p>

              <div className="space-y-2">
                <a
                  href="https://www.linkedin.com/in/marko-ingjikj-19631a272/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-color-ink-secondary hover:text-color-accent transition-colors">
                  <FaLinkedin size={16} color="#3178C6" />
                  <span className="hover:text-color-link duration-150">
                    LinkedIn
                  </span>
                </a>

                <a
                  href="https://github.com/Marko-Ingjikj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-color-ink-secondary hover:text-color-accent transition-colors">
                  <FaGithub size={16} />
                  <span className="hover:text-color-link duration-150">
                    GitHub
                  </span>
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
