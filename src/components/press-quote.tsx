import { Newspaper } from "lucide-react";

/** ecell testimonial card: dark speech bubble with circular avatar, accent name, quoted text. */
export function PressQuote() {
  return (
    <figure className="on-dark relative mx-auto max-w-[800px] rounded-t-xl rounded-br-xl bg-card px-6 pt-8 pb-10 text-center md:px-16 md:pt-10 md:pb-12">
      <div className="mx-auto grid size-[72px] place-items-center md:size-[100px] rounded-full border-2 border-accent/60 bg-black text-accent">
        <Newspaper size={42} strokeWidth={1.3} />
      </div>
      <figcaption className="mt-5">
        <p className="text-2xl font-bold text-accent">The Hindu</p>
        <p className="text-accent/80">Bengaluru Bureau, on Social Hackathon 2025</p>
      </figcaption>
      <blockquote className="relative mt-6 text-base leading-relaxed text-white md:text-lg">
        <span aria-hidden className="absolute -top-4 -left-2 font-serif text-6xl leading-none text-accent md:-left-6">&ldquo;</span>
        The CMR Institute of Technology, Bengaluru, hosted a two-day &lsquo;Social Hackathon 2025&rsquo;, a national-level 24-hour event
        championing technological solutions for societal impact.
        <span aria-hidden className="absolute -right-2 -bottom-10 font-serif text-6xl leading-none text-accent md:-right-6">&rdquo;</span>
      </blockquote>
      {/* bubble tail */}
      <span aria-hidden className="absolute -bottom-4 left-0 h-4 w-20 bg-card [clip-path:polygon(0_0,100%_0,0_100%)]" />
    </figure>
  );
}
