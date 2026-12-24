"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import clsx from "clsx";
import { events } from "@/lib/data";

/** Home page order: flagship first, then the club's recurring events. */
const order = ["social-hackathon", "innovite-2026", "shark-tank", "samosa-party", "faculty-debate"];
const panels = order.map((slug) => events.find((e) => e.slug === slug)).filter((e) => e?.short) as typeof events;

/** ecell "International Reach": equal photo panels with vertical labels; hover widens one and reveals its story. */
export function EventPanels() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className="on-dark rounded-lg bg-[#1c1c1c] p-2.5 shadow-[0_20px_50px_rgba(0,0,0,.35)]" onMouseLeave={() => setActive(null)}>
      <div className="flex flex-col gap-2.5 md:h-[480px] md:flex-row">
        {panels.map((e, i) => {
          const open = active === i;
          return (
            <Link
              key={e.slug}
              href={e.href ?? `/events#${e.slug}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              data-panel
              aria-label={`${e.title}: ${e.summary}`}
              className={clsx(
                "group relative isolate overflow-hidden border border-accent/50 transition-[flex-grow] duration-500 ease-out",
                open ? "md:grow-[3.2]" : "md:grow",
                "h-[160px] md:h-auto md:basis-0",
              )}
            >
              <Image
                src={e.poster.src}
                alt=""
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className={clsx("-z-20 object-cover transition-transform duration-700", open && "scale-105")}
              />
              {/* ecell darkening: dim at rest, deeper when open so the text reads */}
              <div aria-hidden className={clsx("absolute inset-0 -z-10 transition-colors duration-500", open ? "bg-black/75" : "bg-black/75 md:bg-black/70")} />

              {/* vertical label (desktop, collapsed) */}
              <span
                className={clsx(
                  "pointer-events-none absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 -rotate-90 text-[30px] font-bold tracking-[0.12em] whitespace-nowrap text-white uppercase [text-shadow:0_2px_14px_rgba(0,0,0,.9)] transition-opacity duration-300 md:block",
                  open ? "opacity-0" : "opacity-100",
                )}
              >
                {e.short}
              </span>

              {/* expanded story (always shown on mobile) */}
              <div
                className={clsx(
                  "flex h-full flex-col items-center justify-center px-6 text-center transition-opacity duration-300 md:px-12",
                  open ? "opacity-100 md:delay-200" : "md:opacity-0",
                )}
              >
                <h3 className="[text-shadow:0_2px_14px_rgba(0,0,0,.9)] text-xl font-bold tracking-[0.12em] text-white uppercase md:text-[34px]">{e.title}</h3>
                <p className="mt-2 line-clamp-2 max-w-xl text-sm text-white/90 md:mt-8 md:line-clamp-none md:text-lg">{e.summary}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
