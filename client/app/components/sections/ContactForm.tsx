"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"success" | "error" | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSubmitting(true);
    setStatus(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const formspreeUrl = process.env.NEXT_PUBLIC_CONTACT_FORMSPREE_LINK;

      if (!formspreeUrl) {
        throw new Error("Missing Formspree environment variable");
      }

      const response = await fetch(formspreeUrl, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Something went wrong.");
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        type="email"
        name="email"
        placeholder="Email"
        required
        className="w-full rounded-lg border border-color-border bg-transparent px-3 py-2 text-sm outline-none focus:border-color-accent transition-colors"
      />

      <textarea
        name="message"
        placeholder="Message"
        required
        rows={4}
        className="w-full resize-y rounded-lg border border-color-border bg-transparent px-3 py-2 text-sm outline-none focus:border-color-accent transition-colors"
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-color-accent-default px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60">
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>

      {status === "success" && (
        <p role="status" className="text-sm text-green-600">
          Message sent successfully! I'll get back to you soon.
        </p>
      )}

      {status === "error" && (
        <p role="alert" className="text-sm text-red-500">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
