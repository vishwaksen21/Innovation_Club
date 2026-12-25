import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { Button, PageBanner } from "@/components/ui";
import { getContent } from "@/lib/content";
import { hackathon } from "@/lib/data";

export const metadata: Metadata = {
  title: "The Social Hackathon",
  description: "The Social Hackathon, Innovation Club CMRIT's flagship event: a national-level hackathon for social impact. Full details on the official website.",
  alternates: { canonical: "/hackathon" },
};

/** Flagship page: a short introduction only. Themes, schedule, prizes and the rest live on the official website. */
export default async function HackathonPage() {
  const { settings: socials } = await getContent();
  return (
    <>
      <PageBanner title={hackathon.name} crumb="Our Flagship Event">{socials.hackathonTagline}</PageBanner>
      <section className="py-14 md:py-20">
        <div className="shell grid items-center gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <Reveal className="mx-auto w-full max-w-[280px] md:max-w-[420px]">
            <div className="rounded-[20px] bg-card p-3 shadow-[0_20px_45px_rgba(0,0,0,.25)]">
              <Image src="/events/social-hackathon.jpg" alt={`${hackathon.name} poster`} width={905} height={1280} sizes="(min-width: 768px) 420px, 90vw" className="h-auto w-full rounded-xl border border-accent/40" priority />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm font-semibold tracking-[0.14em] text-accent-text uppercase">Our Flagship Event</p>
            <h2 className="heading mt-2 text-[40px] md:text-[64px]">{hackathon.name}</h2>
            <div className="mt-4 space-y-4 text-base leading-[1.6] text-ink-2 md:mt-6 md:text-lg">
              {socials.hackathonAbout.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="on-dark mt-10 rounded-xl bg-card p-6">
              <p className="text-lg font-semibold text-white">For more information, visit the Social Hackathon website.</p>
              <div className="mt-5"><Button href={socials.hackathonSite} size="md">Visit the Website</Button></div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
