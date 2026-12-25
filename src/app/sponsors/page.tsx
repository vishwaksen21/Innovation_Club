import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { SponsorCard } from "@/components/sponsor-card";
import { Button, PageBanner, SectionHeading } from "@/components/ui";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Sponsors",
  description: "The brands and organisations that have backed Innovation Club CMRIT and The Social Hackathon.",
  alternates: { canonical: "/sponsors" },
};

export default async function SponsorsPage() {
  const { sponsors, settings: socials } = await getContent();
  return (
    <>
      <PageBanner title="Our Sponsors" crumb="Sponsors">
        The brands and organisations that have backed Innovation Club and its events.
      </PageBanner>

      <section className="py-14 md:py-20">
        <div className="shell">
          <SectionHeading title="Sponsors & Partners" className="mb-8 md:mb-12">
            Thank you to everyone who has helped us put on The Social Hackathon and our campus events.
          </SectionHeading>
          <ul className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {sponsors.map((s, i) => (
              <Reveal key={s.name} as="li" delay={i * 0.06} className="w-[calc(50%-8px)] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
                <SponsorCard sponsor={s} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-panel py-14 md:py-20">
        <div className="shell">
          <Reveal className="on-dark mx-auto max-w-3xl rounded-[20px] bg-card px-8 py-12 text-center">
            <h2 className="heading text-4xl md:text-5xl">Partner With Us</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-ink-2">
              Want to reach students from across India who build technology for social good? We&apos;d love to talk.
            </p>
            <div className="mt-8">
              <Button href={`mailto:${socials.email}`} size="md">Get in Touch</Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
