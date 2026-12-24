import { CalendarHeart, ChevronRight, Clock, Lightbulb, Rocket, Trophy, Users } from "lucide-react";
import { Hero } from "@/components/hero";
import { Counter } from "@/components/counter";
import { PressQuote } from "@/components/press-quote";
import { Reveal } from "@/components/reveal";
import { EventPanels } from "@/components/event-panels";
import { SponsorStrip } from "@/components/sponsor-strip";
import { Button, FullTeamPhoto, SectionHeading } from "@/components/ui";
import { editions } from "@/lib/data";

const pillars = [
  { icon: Rocket, title: "The Social Hackathon", text: "Our flagship: a national-level 24-hour hackathon where teams from across India build technology for social impact." },
  { icon: CalendarHeart, title: "Campus Events", text: "Innovite treasure hunts, Shark Tank pitches at Cultura, faculty debates and networking meet-ups through the year." },
  { icon: Lightbulb, title: "Innovation Ecosystem", text: "Part of CMRIT's Institution's Innovation Council (IIC), alongside the Idea Club and Start-up Club, growing a culture of building on campus." },
];

const stats = [
  { icon: Users, value: 1000, suffix: "+", label: "Teams Registered" },
  { icon: Trophy, value: 50, prefix: "₹", suffix: "K", label: "Prize Pool" },
  { icon: Clock, value: 24, suffix: "H", label: "Non-stop Hacking" },
  { icon: Lightbulb, value: 6, label: "Impact Themes" },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* What is */}
      <section id="what" className="scroll-mt-[86px] pt-14 pb-10 md:pt-20 md:pb-16">
        <div className="shell">
          <SectionHeading title="What is Innovation Club?">
            &ldquo;Innovation Club CMRIT brings together students who want to build, not just learn. Through hands-on sessions,
            team projects and The Social Hackathon, a national-level 24-hour hackathon, we help students turn everyday problems into
            working prototypes, with mentors, peers and a stage to show what they&apos;ve built.&rdquo;
          </SectionHeading>
        </div>
      </section>

      {/* Stats band */}
      <section className="on-dark relative isolate overflow-hidden bg-panel py-14 md:py-20">
        <div aria-hidden className="grid-bg absolute inset-0 -z-10" />
        <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 size-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(242,225,76,.12),transparent_62%)]" />
        <dl className="shell grid grid-cols-2 gap-y-10 md:gap-y-14 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="flex flex-col items-center text-center">
              <s.icon size={88} strokeWidth={1} className="size-14 text-white md:size-[88px]" aria-hidden />
              <dd className="mt-3 text-[28px] leading-tight font-bold text-accent md:mt-4 md:text-[35px]">
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </dd>
              <dt className="text-base font-semibold text-white md:text-xl">{s.label}</dt>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* What we do (ecell: Our Initiatives) */}
      <section className="py-14 md:py-20">
        <div className="shell">
          <SectionHeading title="What We Do" className="mb-8 md:mb-12">
            A student platform for innovators from every department, building creativity and a better society through technology.
          </SectionHeading>
          <div className="grid gap-8 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08} className="group [perspective:1200px]">
                <div
                  tabIndex={0}
                  className="grid h-full min-h-[230px] outline-none md:min-h-[340px] transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] focus:[transform:rotateY(180deg)]"
                >
                  <div className="frame col-start-1 row-start-1 flex flex-col items-center justify-center p-8 text-center [backface-visibility:hidden] md:p-10">
                    <p.icon size={72} strokeWidth={1.1} className="size-12 text-white md:size-[72px]" aria-hidden />
                    <h3 className="mt-4 text-xl font-bold text-accent md:mt-6 md:text-2xl">{p.title}</h3>
                  </div>
                  <div className="frame col-start-1 row-start-1 flex flex-col items-center justify-center p-8 text-center [backface-visibility:hidden] md:p-10 [transform:rotateY(180deg)]">
                    <h3 className="text-xl font-bold text-accent md:text-2xl">{p.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink-2 md:text-base">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-center text-ink-3">Faculty coordinator: <span className="font-semibold text-ink">Dr. Sharmila K P</span></p>
        </div>
      </section>

      {/* Events (ecell: Our International Reach) */}
      <section className="bg-panel py-14 md:py-20">
        <div className="shell">
          <SectionHeading title="Our Events" className="mb-8 md:mb-12">
            From a national-level hackathon to treasure hunts, pitch battles, debates and meet-ups. Hover or tap a panel to explore.
          </SectionHeading>
          <Reveal>
            <EventPanels />
          </Reveal>
          <div className="mt-10 text-center">
            <Button href="/events" size="md">See All Events</Button>
          </div>
        </div>
      </section>

      {/* Social Hackathon editions */}
      <section className="py-14 md:py-20">
        <div className="shell">
          <SectionHeading title="The Social Hackathon Through the Years" className="mb-8 md:mb-14">
            Our flagship national-level 24-hour hackathon, where teams from across India build technology for social impact.
          </SectionHeading>
          {/* Pipeline: oldest → newest, one compact stage per edition */}
          <ol className="relative grid gap-6 md:grid-cols-3 md:gap-8">
            {/* track: vertical on mobile, horizontal through the nodes on desktop */}
            <span aria-hidden className="absolute top-2 bottom-2 left-[27px] w-0.5 md:left-[35px] overflow-hidden bg-heading/25 md:top-[35px] md:right-[16.66%] md:bottom-auto md:left-[16.66%] md:h-0.5 md:w-auto">
              <span className="pipeline-flow absolute inset-0 bg-[linear-gradient(90deg,transparent,var(--heading),transparent)]" />
            </span>
            {[...editions].reverse().map((e, i, all) => {
              const latest = i === all.length - 1;
              return (
                <Reveal as="li" key={e.year} delay={i * 0.12} className="relative flex gap-4 md:flex-col md:items-center md:gap-0 md:text-center">
                  <span
                    className={`on-dark relative z-10 grid size-14 shrink-0 place-items-center rounded-full border-2 bg-black font-display text-2xl text-accent md:size-[72px] md:text-3xl ${latest ? "border-accent shadow-[0_0_0_6px_var(--accent-soft),0_0_30px_var(--glow)]" : "border-accent/50"}`}
                  >
                    {e.year}
                  </span>
                  {i < all.length - 1 && (
                    <ChevronRight aria-hidden size={22} className="absolute top-[25px] -right-[calc(1rem+11px)] hidden text-heading md:block" />
                  )}
                  <article className={`on-dark w-full flex-1 rounded-xl bg-card p-4 md:mt-8 md:p-6 md:flex md:flex-col md:items-center ${latest ? "ring-1 ring-accent/60" : ""}`}>
                    {latest && <span className="mb-3 inline-block rounded-full bg-accent px-3 py-1 text-[11px] font-bold tracking-wider text-on-accent uppercase">Latest</span>}
                    <h3 className="text-base font-bold text-white md:text-lg">{e.title}</h3>
                    <p className="mt-1 text-sm font-medium text-green">{e.date}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5 md:mt-5 md:justify-center md:gap-2">
                      {e.facts.map((f) => <li key={f} className="rounded-full border border-accent/50 px-2.5 py-0.5 text-[11px] font-semibold text-accent md:px-3 md:py-1 md:text-xs">{f}</li>)}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </ol>
          <div className="mt-10 text-center md:mt-12">
            <Button href="/hackathon" size="md">Explore Our Flagship Event</Button>
          </div>
        </div>
      </section>

      {/* Team (ecell: Inspirational Speakers) */}
      <section className="bg-panel py-14 md:py-20">
        <div className="shell">
          <SectionHeading title="Our Team" className="mb-8 md:mb-12">
            Meet the students who plan, build and run every Innovation Club event.
          </SectionHeading>
          <Reveal>
            <FullTeamPhoto />
          </Reveal>
        </div>
      </section>

      {/* Press (ecell: Testimonial) */}
      <section className="py-14 md:py-20">
        <div className="shell">
          <SectionHeading title="In the News" className="mb-8 md:mb-12" />
          <Reveal>
            <PressQuote />
          </Reveal>
        </div>
      </section>

      {/* Sponsors (ecell: Partners) */}
      <section className="bg-panel py-14 md:py-20">
        <div className="shell">
          <SectionHeading title="Our Sponsors & Partners" className="mb-8 md:mb-12">
            The brands and organisations that have backed Innovation Club and its events.
          </SectionHeading>
          <Reveal>
            <SponsorStrip />
          </Reveal>
          <div className="mt-10 text-center">
            <Button href="/sponsors" size="md">View All Sponsors</Button>
          </div>
        </div>
      </section>
    </>
  );
}
