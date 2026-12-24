import Image from "next/image";
import clsx from "clsx";

/** Bulb emblem: vector bulb, rays and base, with the logo's brain artwork centred in the glass. */
export function Emblem({ className }: { className?: string }) {
  // Rays fan out from the glass centre (0,-8) at 0°, ±36°, ±72° from vertical.
  const rays = [0, 36, -36, 72, -72].map((deg) => {
    const r = (deg * Math.PI) / 180;
    const [sx, sy] = [Math.sin(r), -Math.cos(r)];
    return { x1: 29 * sx, y1: -8 + 29 * sy, x2: 38 * sx, y2: -8 + 38 * sy };
  });
  return (
    <svg viewBox="-42 -50 84 92" className={clsx("aspect-[84/92] w-auto overflow-visible", className)} aria-hidden>
      {/* Tilted 18° clockwise like the logo; offset measured so the tilted bulb and rays sit centred in the badge. */}
      <g transform="translate(-2.3 -6.1)">
      <g transform="rotate(18 0 -4)" fill="none" stroke="var(--accent)" strokeLinecap="round" strokeLinejoin="round">
        {rays.map((l, i) => <line key={i} {...l} strokeWidth="3.2" />)}
        <path d="M-10,21 C-10,12 -22,5 -22,-8 A22,22 0 1 1 22,-8 C22,5 10,12 10,21 Z" strokeWidth="3" />
        <line x1="-10" y1="26" x2="10" y2="26" strokeWidth="3" />
        <line x1="-9" y1="31" x2="9" y2="31" strokeWidth="3" />
        <path d="M-6,36 h12" strokeWidth="3" />
      </g>
      {/* The logo's brain already carries the tilt; placed at the rotated glass centre (1.2, -7.8). */}
      <image href="/brand/brain.png" x="-15.8" y="-24.3" width="34" height="33" />
      </g>
    </svg>
  );
}

/** Transparent full wordmark, blends into any dark background. */
export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return <Image src="/brand/logo.png" alt="Innovation Club CMRIT" width={610} height={264} priority={priority} className={clsx("w-auto", className)} />;
}
