"use client";

import { Send } from "lucide-react";
import { useState } from "react";
import { useContent } from "./content-provider";

const topics = ["Join the club", "Social Hackathon", "Sponsorship / partnership", "Something else"];

/** No backend needed: composes a pre-filled email in the visitor's mail app. */
export function ContactForm() {
  const [topic, setTopic] = useState(topics[0]);
  const { settings: socials } = useContent();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `[${topic}] from ${f.get("name")}`;
    const body = `${f.get("message")}\n\n${f.get("name")}\n${f.get("email")}${f.get("college") ? `\n${f.get("college")}` : ""}`;
    window.location.href = `mailto:${socials.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const field = "h-12 w-full rounded-xl border border-line-2 bg-bg px-4 text-ink placeholder:text-ink-3 focus:border-accent focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="on-dark rounded-2xl border border-line bg-raised p-6 md:p-8">
      <fieldset>
        <legend className="label">What&apos;s it about?</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {topics.map((t) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="peer sr-only" />
              <span className="inline-block rounded-full border border-line-2 px-4 py-2 text-sm text-ink-2 transition peer-checked:border-accent peer-checked:bg-accent peer-checked:text-on-accent peer-focus-visible:outline-2 peer-focus-visible:outline-accent">
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="label">Name</span>
          <input name="name" required autoComplete="name" className={`${field} mt-2`} placeholder="Your name" />
        </label>
        <label className="block">
          <span className="label">Email</span>
          <input name="email" type="email" required autoComplete="email" className={`${field} mt-2`} placeholder="you@college.edu" />
        </label>
        <label className="block sm:col-span-2">
          <span className="label">College (optional)</span>
          <input name="college" autoComplete="organization" className={`${field} mt-2`} placeholder="CMR Institute of Technology" />
        </label>
        <label className="block sm:col-span-2">
          <span className="label">Message</span>
          <textarea name="message" required rows={5} className={`${field} mt-2 h-auto resize-y py-3`} placeholder="Tell us about your idea or question…" />
        </label>
      </div>
      <button type="submit" className="group mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-medium text-on-accent transition hover:shadow-[0_0_0_6px_var(--accent-soft),0_0_40px_var(--glow)] motion-safe:active:scale-[.97]">
        Compose email <Send size={16} className="transition-transform group-hover:translate-x-0.5" />
      </button>
      <p className="mt-3 text-sm text-ink-3">Opens your email app with the message ready to send.</p>
    </form>
  );
}
