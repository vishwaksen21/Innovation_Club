import type { Metadata } from "next";
import Image from "next/image";
import { CalendarDays, Clock, MapPin, Ticket, Trophy } from "lucide-react";
import clsx from "clsx";
import { PhotoStrip } from "@/components/photo-strip";
import { Reveal } from "@/components/reveal";
import { Button, PageBanner, SectionHeading } from "@/components/ui";
import { getContent } from "@/lib/content";
import type { ClubEvent } from "@/lib/data";

export const metadata: Metadata = {
  title: "Events",
  description: "Events by Innovation Club CMRIT: The Social Hackathon, Innovite treasure hunts, Shark Tank, networking at Samosa Party and the Faculty Debate.",
  alternates: { canonical: "/events" },
};

const factIcons = { Prizes: Trophy, Entry: Ticket } as const;

function details(e: ClubEvent) {
  return [
    e.date && { icon: CalendarDays, label: "Date", value: e.date },
    e.time && { icon: Clock, label: "Time", value: e.time },
    e.venue && { icon: MapPin, label: "Venue", value: e.venue },
    ...(e.facts ?? []).map((f) => ({ icon: factIcons[f.label as keyof typeof factIcons] ?? Trophy, label: f.label, value: f.value })),
  ].filter(Boolean) as { icon: typeof Trophy; label: string; value: string }[];
}

/** Poster in a dark ecell-style frame; opens full size. */
function Poster({ e, className }: { e: ClubEvent; className?: string }) {
  return (
    <a href={e.poster.src} target="_blank" rel="noopener noreferrer" aria-label={`${e.title} poster, full size`} className={clsx("group block rounded-[20px] bg-card p-3 shadow-[0_20px_45px_rgba(0,0,0,.25)]", className)}>
      <div className="overflow-hidden rounded-xl border border-accent/40">
        <Image src={e.poster.src} alt={`${e.title} poster`} width={e.poster.width} height={e.poster.height} sizes="(min-width: 768px) 440px, 90vw" className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]" />
      </div>
    </a>
  );
}

function Details({ e }: { e: ClubEvent }) {
  return (
    <ul className="on-dark mt-8 max-w-lg divide-y divide-line rounded-xl border border-line bg-card">
      {details(e).map((d) => (
        <li key={d.label} className="flex items-center gap-4 px-5 py-4">
          <d.icon size={22} strokeWidth={1.6} className="shrink-0 text-accent" />
          <span className="label w-14 shrink-0">{d.label}</span>
          <span className="text-white">{d.value}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function EventsPage() {
  const { events } = await getContent();
  const featured = events.find((e) => e.featured);
  const rest = events.filter((e) => !e.featured);
  return (
    <>
      <PageBanner title="Our Events" crumb="Events">Hackathons, treasure hunts, pitch battles, debates and meet-ups that bring the CMRIT community together.</PageBanner>

      {featured && (
        <section id={featured.slug} className="on-dark relative isolate overflow-hidden bg-panel py-14 md:py-20">
          <div aria-hidden className="grid-bg absolute inset-0 -z-10" />
          <div aria-hidden className="absolute top-1/2 left-1/4 -z-10 size-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(242,225,76,.14),transparent_62%)]" />
          <div className="shell grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <Reveal className="mx-auto w-full max-w-[280px] md:max-w-[420px]"><Poster e={featured} className="bg-[#1c1c1c] ring-1 ring-accent/30" /></Reveal>
            <Reveal delay={0.1} className="min-w-0">
              <span className="inline-block rounded-full bg-accent px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-on-accent uppercase">Our Flagship Event</span>
              <p className="mt-5 text-sm font-semibold tracking-[0.14em] text-green uppercase">{featured.kind}</p>
              <h2 className="heading mt-2 text-[40px] md:text-[72px]">{featured.title}</h2>
              <p className="mt-5 max-w-lg text-base leading-[1.6] text-ink-2 md:text-lg">{featured.summary}</p>
              <PhotoStrip photos={featured.photos} title={featured.title} className="mt-6 max-w-lg" />
              {featured.href && <div className="mt-8"><Button href={featured.href} size="md">Explore {featured.title}</Button></div>}
            </Reveal>
          </div>
        </section>
      )}

      <section className="py-14 md:py-20">
        <div className="shell">
          <SectionHeading title="More Events" className="mb-8 md:mb-16" />
          <div className="space-y-14 md:space-y-28">
            {rest.map((e, i) => (
              <article key={e.slug} id={e.slug} className="grid scroll-mt-[110px] items-center gap-6 md:grid-cols-2 md:gap-16">
                <Reveal className={clsx("mx-auto w-full max-w-[280px] md:max-w-[420px]", i % 2 && "md:order-2")}><Poster e={e} /></Reveal>
                <Reveal delay={0.1} className="min-w-0">
                  <p className="text-sm font-semibold tracking-[0.14em] text-accent-text uppercase">{e.kind}</p>
                  <h2 className="heading mt-2 text-[40px] md:text-[64px]">{e.title}</h2>
                  {e.subtitle && <p className="mt-1 text-xl font-semibold text-ink">{e.subtitle}</p>}
                  <p className="mt-5 max-w-lg text-base leading-[1.6] text-ink-2 md:text-lg">{e.summary}</p>
                  <Details e={e} />
                  <PhotoStrip photos={e.photos} title={e.title} className="mt-5 max-w-lg" />
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
