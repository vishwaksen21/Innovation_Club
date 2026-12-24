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
          {/* Zigzag timeline: outlined year on one side of a thin gold spine, details on the other */}
          <ol className="relative mx-auto max-w-5xl">
            <span aria-hidden className="absolute top-3 bottom-3 left-[7px] w-px bg-[linear-gradient(180deg,transparent,var(--heading)_8%,var(--heading)_92%,transparent)] md:left-1/2" />
            {editions.map((e, i) => {
              const flip = i % 2 === 1;
              return (
                <Reveal as="li" key={e.year} delay={i * 0.06} className="group relative grid items-center gap-1 py-6 pl-10 md:grid-cols-2 md:gap-0 md:py-8 md:pl-0">
                  <span aria-hidden className={`absolute top-[54px] left-0 size-[15px] -translate-y-1/2 md:top-1/2 rounded-full border-[3px] border-bg md:left-1/2 md:-translate-x-1/2 ${i === 0 ? "bg-heading shadow-[0_0_0_5px_var(--accent-soft),0_0_18px_var(--glow)]" : "bg-heading/70"}`} />
                  <p
                    className={`heading text-6xl leading-none text-transparent transition-colors duration-500 [-webkit-text-stroke:1.5px_var(--heading)] group-hover:text-heading md:text-[112px] ${flip ? "md:order-2 md:pl-14" : "md:pr-14 md:text-right"}`}
                  >
                    {e.year}
                  </p>
                  <div className={flip ? "md:order-1 md:pr-14 md:text-right" : "md:pl-14"}>
                    {i === 0 && <span className="mb-2 inline-block rounded-full bg-black px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] text-accent uppercase">Latest</span>}
                    <h3 className="text-lg font-bold text-ink md:text-xl">{e.title}</h3>
                    <p className="mt-0.5 text-sm font-medium text-accent-text">{e.date === e.year ? e.venue : `${e.date} · ${e.venue}`}</p>
                    <p className={`mt-2 max-w-md text-[15px] leading-relaxed text-ink-2 ${flip ? "md:ml-auto" : ""}`}>{e.summary}</p>
                    <ul className={`mt-3 flex flex-wrap gap-x-4 gap-y-1 ${flip ? "md:justify-end" : ""}`}>
                      {e.facts.map((f) => (
                        <li key={f} className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-ink uppercase">
                          <span aria-hidden className="size-1.5 rounded-full bg-heading" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </ol>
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
