"use client";

import { ArrowRight } from "lucide-react";
import { useContent } from "./content-provider";

/** ecell-style pill: visitor leaves their email, and their mail app opens a note to the club (same approach as the contact form). */
export function FooterEmail() {
  const { settings: socials } = useContent();
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    const subject = "Getting in touch with Innovation Club";
    const body = `Hi Innovation Club,\n\nI'd like to get in touch. You can reach me at: ${email}\n`;
    window.location.href = `mailto:${socials.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  return (
    <form onSubmit={onSubmit} className="mt-2 flex max-w-xs items-center rounded-full border-2 border-accent/80 py-1 pr-1 pl-4 transition-colors focus-within:border-accent">
      <label htmlFor="footer-email" className="sr-only">Your email</label>
      <input
        id="footer-email"
        name="email"
        type="email"
        required
        placeholder="Enter your email"
        className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-ink-3 focus:outline-none"
      />
      <button type="submit" aria-label="Contact us" className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-black transition hover:scale-105 hover:bg-white">
        <ArrowRight size={18} strokeWidth={2.2} />
      </button>
    </form>
  );
}
