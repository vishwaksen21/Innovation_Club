import Image from "next/image";
import type { Sponsor } from "@/lib/data";

/** Home page: one slim, slowly scrolling row of sponsor logos. Pauses on hover. */
export function SponsorStrip({ sponsors }: { sponsors: Sponsor[] }) {
  const row = (dup: boolean) =>
    sponsors.map((s) => (
      <li key={`${s.name}${dup ? "-dup" : ""}`} aria-hidden={dup || undefined} className={dup ? "marquee-dup mr-3 sm:mr-5" : "mr-3 sm:mr-5"}>
        <div title={s.name} className="grid h-16 w-36 place-items-center rounded-lg border border-accent/40 px-3 sm:h-24 sm:w-52 sm:rounded-xl sm:px-6" style={{ background: s.plate ?? "#ffffff" }}>
          {s.logo ? (
            <Image
              src={s.logo.src}
              alt={dup ? "" : `${s.name} logo`}
              width={s.logo.width}
              height={s.logo.height}
              unoptimized={s.logo.src.endsWith(".svg")}
              className="h-auto max-h-12 w-auto sm:max-h-[76px] max-w-full object-contain"
            />
          ) : (
            <span className="text-center text-xl leading-tight font-extrabold tracking-tight text-black">{s.name}</span>
          )}
        </div>
      </li>
    ));
  return (
    <div className="group rounded-[16px] bg-card py-4 sm:rounded-[20px] sm:py-6 shadow-[0_20px_45px_rgba(0,0,0,.25)]">
      <div className="overflow-hidden">
        <ul aria-label="Our sponsors" className="marquee-track flex w-max pl-3 sm:pl-5 group-hover:[animation-play-state:paused]">
          {row(false)}
          {row(true)}
        </ul>
      </div>
    </div>
  );
}
