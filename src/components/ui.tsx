import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Emblem } from "./logo";
import { Reveal } from "./reveal";

/** ecell section heading: centered Bebas Neue in accent, Poppins 18px/27px intro. */
export function SectionHeading({ title, children, className }: { title: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <Reveal className={clsx("mx-auto max-w-5xl text-center", className)}>
      <h2 className="heading text-[38px] md:text-[64px]">{title}</h2>
      {children && <p className="mt-3 text-base leading-[1.5] text-ink-2 md:mt-4 md:text-lg">{children}</p>}
    </Reveal>
  );
}

/** ecell "Know More" pill: bold text, round arrow icon, deep shadow. */
export function Button({
  href,
  children,
  variant = "solid",
  size = "lg",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  size?: "lg" | "md";
  className?: string;
}) {
  const cls = clsx(
    "group inline-flex items-center justify-center gap-3 rounded-full font-bold whitespace-nowrap transition-all duration-300 motion-safe:active:scale-[.97]",
    size === "lg" ? "h-[53px] min-w-[240px] px-8 text-xl" : "h-11 px-6 text-base",
    variant === "solid"
      ? "bg-btn text-btn-fg shadow-[0_10px_20px_rgba(0,0,0,.28)] hover:shadow-[0_10px_30px_var(--glow)]"
      : "border-2 border-btn text-btn hover:bg-btn hover:text-btn-fg",
    className,
  );
  const icon = (
    <span className={clsx("grid place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-1", size === "lg" ? "size-7" : "size-6", variant === "solid" ? "bg-btn-fg text-btn" : "bg-btn text-btn-fg group-hover:bg-btn-fg group-hover:text-btn")}>
      <ArrowRight size={size === "lg" ? 17 : 14} strokeWidth={2.5} />
    </span>
  );
  const ext = /^(https?:|mailto:|tel:)/.test(href);
  return ext ? (
    <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
      {children}
      {icon}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
      {icon}
    </Link>
  );
}

/** Inner-page banner: Bebas title over a dark grid with breadcrumb. */
export function PageBanner({ title, crumb, children }: { title: string; crumb: string; children?: ReactNode }) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-black pt-[86px]">
      <div aria-hidden className="grid-bg absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(242,225,76,.16),transparent_62%)]" />
      <div className="shell flex min-h-[220px] flex-col items-center justify-center py-10 text-center md:min-h-[320px] md:py-16">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-ink-3">
          <Link href="/" className="hover:text-accent">Home</Link>
          <ChevronRight size={14} />
          <span className="text-white">{crumb}</span>
        </nav>
        <h1 className="heading mt-3 text-[44px] md:mt-4 md:text-[88px]">{title}</h1>
        {children && <p className="mt-3 max-w-2xl text-base text-ink-2 md:mt-4 md:text-lg">{children}</p>}
      </div>
    </section>
  );
}

/** Rotating emblem "coin": concentric rings, ring text spread evenly over the full circle, bulb centred. */
export function CoinBadge({ className }: { className?: string }) {
  // Non-breaking spaces keep the gap around each bullet equal, including where the ring wraps.
  const text = "INNOVATION CLUB\u00a0\u00a0•\u00a0\u00a0CMR INSTITUTE OF TECHNOLOGY\u00a0\u00a0•\u00a0\u00a0BENGALURU\u00a0\u00a0•\u00a0\u00a0";
  const r = 76; // text baseline radius in a 200×200 box
  return (
    <div className={clsx("relative aspect-square", className)}>
      <div aria-hidden className="absolute inset-[-14%] rounded-full bg-[radial-gradient(circle,rgba(242,225,76,.2),transparent_65%)]" />
      <svg viewBox="0 0 200 200" className="absolute inset-0 overflow-visible drop-shadow-[0_20px_40px_rgba(0,0,0,.55)]" aria-hidden>
        <defs>
          <radialGradient id="coin-face" cx="38%" cy="32%" r="75%">
            <stop offset="0" stopColor="#2c2c2c" />
            <stop offset="1" stopColor="#0b0b0b" />
          </radialGradient>
          <path id="coin-ring" d={`M100,100 m-${r},0 a${r},${r} 0 1,1 ${2 * r},0 a${r},${r} 0 1,1 -${2 * r},0`} />
        </defs>
        <circle cx="100" cy="100" r="97" fill="url(#coin-face)" stroke="var(--accent)" strokeWidth="2.5" />
        <circle cx="100" cy="100" r="91" fill="none" stroke="var(--accent)" strokeOpacity=".35" strokeWidth=".8" />
        <circle cx="100" cy="100" r="63" fill="#0a0a0a" stroke="var(--accent)" strokeOpacity=".55" strokeWidth="1" />
        <g className="animate-spin-slow origin-center [transform-box:view-box]">
          <text fill="var(--accent)" fontFamily="var(--font-poppins)" fontWeight="700" fontSize="11">
            <textPath href="#coin-ring" textLength={2 * Math.PI * r - 1} lengthAdjust="spacing">{text}</textPath>
          </text>
        </g>
      </svg>
      <div className="absolute inset-[29%] grid place-items-center">
        <Emblem className="h-full drop-shadow-[0_0_14px_rgba(242,225,76,.55)]" />
      </div>
    </div>
  );
}

/** The whole club in one photo, in the dark ecell card frame. */
export function FullTeamPhoto({ className }: { className?: string }) {
  return (
    <figure className={clsx("rounded-[20px] bg-card p-3 shadow-[0_20px_45px_rgba(0,0,0,.25)]", className)}>
      <Image
        src="/team/full-team.jpg"
        alt="The full Innovation Club CMRIT team, 2026"
        width={1600}
        height={709}
        sizes="(min-width: 1280px) 1168px, 94vw"
        className="h-auto w-full rounded-xl border border-accent/40"
      />
    </figure>
  );
}
