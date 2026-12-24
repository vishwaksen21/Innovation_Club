import type { Metadata } from "next";
import { Eye, Target } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Button, CoinBadge, PageBanner, SectionHeading } from "@/components/ui";
import { editions, site } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description: "Innovation Club is a student-led community at CMR Institute of Technology, Bengaluru, and the organiser of The Social Hackathon.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: Target, title: "Our Mission", text: "To give every student the space, team and confidence to turn an idea into a working prototype, and to point that energy at problems that matter to society." },
  { icon: Eye, title: "Our Vision", text: "A campus where building is the default: students graduate having shipped real solutions, not just written about them." },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" crumb="About Us" />

      <section className="overflow-hidden py-14 md:py-20">
        <div className="shell grid items-center gap-14 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <h2 className="heading text-5xl md:text-[64px]">Who We Are</h2>
            <div className="mt-6 space-y-4 text-lg leading-[1.6] text-ink-2">
              <p>
                The Innovation Club is a student-led club at {site.college}, {site.city}. We bring together creators, developers and
                thinkers who want to solve meaningful real-world problems using technology.
              </p>
              <p>
                Our flagship event, The Social Hackathon, is a national-level 24-hour hackathon. In 2026 it drew 1000+ registered teams,
                with 90 finalist teams from five states building on our campus.
              </p>
            </div>
            <div className="mt-8"><Button href="/hackathon" size="md">The Social Hackathon</Button></div>
          </Reveal>
          <Reveal delay={0.1} className="mx-auto w-full max-w-[220px] md:max-w-[340px]">
            <CoinBadge />
          </Reveal>
        </div>
      </section>

      <section className="bg-panel py-14 md:py-20">
        <div className="shell grid gap-5 md:grid-cols-2 md:gap-8">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08} className="frame flex flex-col items-center p-9 text-center md:p-12">
              <v.icon size={64} strokeWidth={1.2} className="size-12 text-white md:size-16" />
              <h2 className="heading mt-4 text-[32px] md:mt-5 md:text-4xl">{v.title}</h2>
              <p className="mt-3 max-w-md text-base leading-relaxed text-white/90 md:mt-4 md:text-lg">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="shell">
          <SectionHeading title="Our Journey" className="mb-8 md:mb-12" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {editions.map((e, i) => (
              <Reveal key={e.year} delay={i * 0.08} className="on-dark rounded-xl bg-card p-6 md:p-8">
                <p className="font-display text-5xl leading-none text-accent md:text-7xl">{e.year}</p>
                <h3 className="mt-3 text-xl font-bold text-white">{e.title}</h3>
                <p className="mt-1 text-sm font-medium text-green">{e.date} · {e.venue}</p>
                <p className="mt-4 leading-relaxed text-ink-2">{e.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {e.facts.map((f) => <li key={f} className="rounded-full border border-accent/50 px-3 py-1 text-xs font-semibold text-accent">{f}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-panel py-14 md:py-20 text-center">
        <div className="shell">
          <SectionHeading title="Be Part of It">Join the club, volunteer for the next edition, or bring your idea to the table.</SectionHeading>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/contact">Join Us</Button>
            <Button href="/team" variant="outline">Meet the Team</Button>
          </div>
        </div>
      </section>
    </>
  );
}
