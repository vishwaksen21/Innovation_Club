import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/contact-form";
import { InstagramIcon, LinkedinIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { PageBanner } from "@/components/ui";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Innovation Club CMRIT: join the club, ask about The Social Hackathon, or partner with us.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const { settings: socials } = await getContent();
  const handle = socials.instagram.replace(/\/+$/, "").split("/").pop();
  const channels: { label: string; value: string; href: string; icon: ReactNode }[] = [
    { label: "Email", value: socials.email, href: `mailto:${socials.email}`, icon: <Mail size={20} /> },
    { label: "Phone", value: socials.phone, href: `tel:${socials.phone.replace(/\s+/g, "")}`, icon: <Phone size={20} /> },
    { label: "Instagram", value: handle ? `@${handle}` : "Instagram", href: socials.instagram, icon: <InstagramIcon size={20} /> },
    { label: "LinkedIn", value: "Innovation Club", href: socials.linkedin, icon: <LinkedinIcon size={18} /> },
  ];
  return (
    <>
      <PageBanner title="Contact Us" crumb="Contact">Want to join the club, have a question about the hackathon, or want to partner with us? We&apos;d love to hear from you.</PageBanner>
      <section className="shell grid grid-cols-1 gap-8 py-14 md:gap-10 md:py-20 lg:grid-cols-[1fr_1.3fr]">
        <div className="flex flex-col gap-4">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.05}>
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="on-dark group flex items-center gap-5 rounded-xl border border-line bg-card p-4 transition hover:border-accent/60 md:p-5"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-line-2 text-accent">{c.icon}</span>
                <span className="min-w-0 flex-1">
                  <span className="label block">{c.label}</span>
                  <span className="mt-1 block text-base [overflow-wrap:anywhere] text-ink md:text-lg">{c.value}</span>
                </span>
                <ArrowUpRight size={18} className="text-ink-3 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text" />
              </a>
            </Reveal>
          ))}
          <Reveal delay={0.25}>
            <a href={socials.mapsUrl} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-5 rounded-2xl border border-dashed border-line-2 p-5 transition hover:border-heading">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-line-2 text-heading"><MapPin size={20} /></span>
              <span>
                <span className="label block">Find us</span>
                <span className="mt-1 block text-ink-2">{socials.address}</span>
              </span>
            </a>
          </Reveal>
        </div>
        <Reveal>
          <ContactForm />
        </Reveal>
      </section>
    </>
  );
}
