"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import clsx from "clsx";
import type { Photo } from "@/lib/data";

/** A row of thumbnails; clicking one opens a full-size viewer with next / previous. */
export function PhotoStrip({ photos, title, className }: { photos?: Photo[]; title: string; className?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos!.length) % photos!.length)), [photos]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, step]);

  if (!photos?.length) return null;
  const current = open === null ? null : photos[open];

  return (
    <>
      <ul className={clsx("flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]", className)}>
        {photos.map((p, i) => (
          <li key={`${p.src}-${i}`} className="shrink-0">
            <button onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1} of ${photos.length}${p.caption ? `: ${p.caption}` : ""}`}
              className="group block overflow-hidden rounded-lg border border-line-2 focus-visible:outline-2">
              <Image src={p.src} alt={p.caption ?? `${title} photo ${i + 1}`} width={p.width} height={p.height} sizes="160px"
                className="h-20 w-auto max-w-none object-cover transition-transform duration-300 group-hover:scale-105 md:h-24" />
            </button>
          </li>
        ))}
      </ul>

      {/* Portal: the strip sits inside animated (transformed) blocks, which would trap a fixed overlay. */}
      {current && createPortal(
        <div role="dialog" aria-modal="true" aria-label={`${title} photos`} className="fixed inset-0 z-[100] flex flex-col bg-black p-4" onClick={() => setOpen(null)}>
          <div className="flex items-center justify-between text-sm text-ink-2">
            <span>{title} · {open! + 1} / {photos.length}</span>
            <button aria-label="Close" className="grid size-10 place-items-center rounded-full text-white hover:bg-white/10"><X /></button>
          </div>
          <div className="relative min-h-0 flex-1" onClick={(e) => e.stopPropagation()}>
            <Image src={current.src} alt={current.caption ?? `${title} photo ${open! + 1}`} fill sizes="100vw" className="object-contain" />
            {photos.length > 1 && (
              <>
                <button aria-label="Previous photo" onClick={() => step(-1)} className="absolute top-1/2 left-0 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white hover:bg-black"><ChevronLeft /></button>
                <button aria-label="Next photo" onClick={() => step(1)} className="absolute top-1/2 right-0 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white hover:bg-black"><ChevronRight /></button>
              </>
            )}
          </div>
          {current.caption && <p className="pt-3 text-center text-white" onClick={(e) => e.stopPropagation()}>{current.caption}</p>}
        </div>,
        document.body,
      )}
    </>
  );
}
