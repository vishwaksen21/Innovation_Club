import Image from "next/image";
import type { Sponsor } from "@/lib/data";

/** Sponsor card in the same style as the Events page poster cards: dark card, gold-edged logo plate. */
export function SponsorCard({ sponsor }: { sponsor: Sponsor }) {
  const { name, note, logo } = sponsor;
  return (
    <div className="group h-full rounded-[14px] bg-card p-2 sm:rounded-[20px] sm:p-3 shadow-[0_20px_45px_rgba(0,0,0,.25)]">
      <div className="grid h-24 place-items-center overflow-hidden rounded-lg border border-accent/40 px-3 sm:h-40 sm:rounded-xl sm:px-8"
        style={{ background: sponsor.plate ?? "#ffffff" }}>
        {logo ? (
          <Image
            src={logo.src}
            alt={`${name} logo`}
            width={logo.width}
            height={logo.height}
            unoptimized={logo.src.endsWith(".svg")}
            className="h-auto max-h-[68px] sm:max-h-[128px] w-auto max-w-[85%] object-contain transition-transform duration-500 group-hover:scale-[1.06]"
          />
        ) : (
          <span className="text-center text-lg leading-tight sm:text-3xl font-extrabold tracking-tight text-black transition-transform duration-500 group-hover:scale-[1.06]">{name}</span>
        )}
      </div>
      <div className="px-1 pt-3 pb-1 text-center sm:px-3 sm:pt-4 sm:pb-2">
        <p className="text-sm leading-snug font-bold text-white sm:text-lg">{name}</p>
        <p className="mt-1 text-[10px] leading-snug font-semibold tracking-wider text-accent uppercase sm:text-xs">{note}</p>
      </div>
    </div>
  );
}
