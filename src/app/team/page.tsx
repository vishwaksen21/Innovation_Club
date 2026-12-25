import type { Metadata } from "next";
import Image from "next/image";
import { LinkedinIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { FullTeamPhoto, PageBanner, SectionHeading } from "@/components/ui";
import { getContent } from "@/lib/content";
import type { Member } from "@/lib/data";

export const metadata: Metadata = {
  title: "Team",
  description: "Meet the students behind Innovation Club CMRIT and The Social Hackathon.",
  alternates: { canonical: "/team" },
};

export default async function TeamPage() {
  const { team } = await getContent();
  const leads = team.filter((m) => m.role !== "Coordinator");
  const coordinators = team.filter((m) => m.role === "Coordinator");
  return (
    <>
      <PageBanner title="Our Team" crumb="Team">Building, organizing, and making it happen.</PageBanner>
      <section className="py-14 md:py-20">
        <div className="shell">
          <SectionHeading title="The Full Team" className="mb-8 md:mb-12">Innovation Club, 2026.</SectionHeading>
          <Reveal><FullTeamPhoto /></Reveal>
        </div>
      </section>
      <section className="bg-panel py-14 md:py-20">
        <div className="shell">
          <SectionHeading title="Core Team" className="mb-8 md:mb-12" />
          <ul className="flex flex-wrap justify-center gap-4 md:gap-8">{leads.map((m, i) => <Card key={m.name} m={m} i={i} />)}</ul>
        </div>
      </section>
      <section className="py-14 md:py-20">
        <div className="shell">
          <SectionHeading title="Coordinators" className="mb-8 md:mb-12" />
          <ul className="flex flex-wrap justify-center gap-4 md:gap-8">{coordinators.map((m, i) => <Card key={m.name} m={m} i={i} />)}</ul>
        </div>
      </section>
    </>
  );
}

function Card({ m, i }: { m: Member; i: number }) {
  return (
    <Reveal as="li" delay={(i % 4) * 0.05} className="group flex w-[calc(50%-8px)] flex-col py-6 md:h-[300px] md:w-[250px] md:py-0 items-center justify-center on-dark rounded-md bg-card px-4 text-center transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,0,0,.5)]">
      <div className="relative size-24 overflow-hidden rounded-full md:size-[150px] border-2 border-accent/60 transition group-hover:border-accent">
        <Image src={m.image} alt={m.name} fill sizes="150px" className="object-cover" />
      </div>
      <p className="mt-4 text-sm font-bold text-accent md:mt-5 md:text-base">{m.name}</p>
      <p className="mt-1 text-xs font-medium text-white md:text-sm">{m.role}</p>
      <span className="mt-3 flex h-4 items-center">
        {m.linkedin && (
          <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`} className="text-ink-3 transition hover:text-accent">
          <LinkedinIcon size={16} />
        </a>
        )}
      </span>
    </Reveal>
  );
}
