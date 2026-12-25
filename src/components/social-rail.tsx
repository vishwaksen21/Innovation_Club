import { Mail } from "lucide-react";
import { getContent } from "@/lib/content";
import { InstagramIcon, LinkedinIcon } from "./icons";

/** ecell-style fixed right rail: dark box, accent icons. */
export async function SocialRail() {
  const { settings: socials } = await getContent();
  const items = [
    { label: "LinkedIn", href: socials.linkedin, icon: <LinkedinIcon size={24} /> },
    { label: "Instagram", href: socials.instagram, icon: <InstagramIcon size={26} /> },
    { label: "Email", href: `mailto:${socials.email}`, icon: <Mail size={26} /> },
  ];
  return (
    <nav aria-label="Social" className="on-dark fixed top-1/2 right-0 z-50 hidden -translate-y-1/2 flex-col gap-1 rounded-l-xl bg-card/95 px-2 py-3 shadow-[0_8px_24px_rgba(0,0,0,.5)] backdrop-blur md:flex">
      {items.map((i) => (
        <a
          key={i.label}
          href={i.href}
          target={i.href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          aria-label={i.label}
          className="grid size-11 place-items-center rounded-lg text-accent transition hover:scale-110 hover:text-white"
        >
          {i.icon}
        </a>
      ))}
    </nav>
  );
}
