"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { nav } from "@/lib/data";
import { useContent } from "./content-provider";
import { Logo } from "./logo";

/** ecell-style header: transparent over the hero, solid on scroll; uppercase Poppins links. */
export function Header() {
  const pathname = usePathname();
  const { settings: s } = useContent();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={clsx(
          "on-dark fixed inset-x-0 top-0 z-[70] transition-[background,box-shadow] duration-300",
          scrolled || open ? "bg-black/95 shadow-[0_4px_20px_rgba(0,0,0,.5)] backdrop-blur" : "bg-transparent",
        )}
      >
        <div className="flex h-[86px] items-center gap-6 px-5 md:px-[52px]">
          <Link href="/" aria-label="Innovation Club CMRIT, home" className="shrink-0">
            <Logo priority className="h-12 md:h-14" />
          </Link>

          <nav aria-label="Main" className="ml-auto hidden items-center gap-[30px] lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={clsx(
                  "relative py-2 text-base uppercase transition-colors",
                  isActive(item.href) ? "text-accent" : "text-white hover:text-accent",
                )}
              >
                {item.label}
                <span className={clsx("absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent transition-transform duration-300", isActive(item.href) ? "scale-x-100" : "scale-x-0")} />
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="ml-auto grid size-11 place-items-center rounded-lg text-white hover:bg-white/10 lg:hidden"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="on-dark fixed inset-0 z-[60] flex flex-col bg-black pt-[110px] lg:hidden"
          >
            <nav aria-label="Mobile" className="shell flex flex-col">
              {nav.map((item, i) => (
                <motion.div key={item.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={clsx("block border-b border-line py-4 font-display text-4xl", isActive(item.href) ? "text-accent" : "text-white")}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="shell mt-auto pb-10">
              <Link href="/contact" className="flex h-12 items-center justify-center rounded-full bg-accent font-bold text-on-accent uppercase">Join Us</Link>
              <a href={`mailto:${s.email}`} className="mt-4 block text-center text-sm text-ink-3">{s.email}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
