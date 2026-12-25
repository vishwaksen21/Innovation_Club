import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { getContent } from "@/lib/content";
import { nav, site } from "@/lib/data";
import { InstagramIcon, LinkedinIcon } from "./icons";
import { Logo } from "./logo";
import { FooterEmail } from "./footer-email";

/** ecell-style footer: logo + socials, accent column headings, tinted copyright bar. */
export async function Footer() {
  const { events, settings: socials } = await getContent();
  const initiatives = [
    { label: "The Social Hackathon", href: "/hackathon" },
    { label: "Social Hackathon Website", href: socials.hackathonSite },
    ...events.filter((e) => !e.featured).map((e) => ({ label: e.title, href: `/events#${e.slug}` })),
  ];
  const year = new Date().getFullYear();
  const heading = "text-base font-bold text-accent uppercase";
  const link = "text-sm text-white transition-colors hover:text-accent";
  return (
    <footer className="on-dark bg-card">
      <div className="shell grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:grid-cols-3 xl:grid-cols-[1.3fr_2fr_0.8fr_1.4fr] xl:gap-10">
        {/* Brand + socials */}
        <div className="col-span-2 md:col-span-1">
          <Link href="/" aria-label="Innovation Club CMRIT, home" className="inline-block">
            <Logo className="h-14" />
          </Link>
          <p className="mt-3 max-w-xs text-sm text-ink-2">Bright ideas, built for real impact. The innovation community of {site.college}.</p>
          <p className="mt-4 text-sm text-white">Contact us</p>
          <FooterEmail />
          <div className="mt-4 flex items-center gap-4">
            <span className="text-sm text-white">Follow us:</span>
            {[
              { label: "LinkedIn", href: socials.linkedin, icon: <LinkedinIcon size={24} /> },
              { label: "Instagram", href: socials.instagram, icon: <InstagramIcon size={26} /> },
              { label: "Email", href: `mailto:${socials.email}`, icon: <Mail size={26} /> },
            ].map((s) => (
              <a key={s.label} href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" aria-label={s.label} className="text-accent transition hover:scale-110 hover:text-white">
                {s.icon}
              </a>
            ))}
          </div>
        </div>
        {/* Initiatives, split over two columns like ecell */}
        <div>
          <p className={heading}>Our Initiatives</p>
          <ul className="mt-3 gap-x-6 xl:columns-2">
            {initiatives.map((l) => <li key={l.href} className="mb-2 break-inside-avoid">{l.href.startsWith("http") ? <a href={l.href} target="_blank" rel="noopener noreferrer" className={link}>{l.label}</a> : <Link href={l.href} className={link}>{l.label}</Link>}</li>)}
          </ul>
        </div>
        <div>
          <p className={heading}>Useful Links</p>
          <ul className="mt-3 space-y-2">
            {nav.map((l) => <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>)}
          </ul>
        </div>
        <div className="col-span-2 md:col-span-3 xl:col-span-1">
          <p className={heading}>Contact</p>
          <ul className="mt-3 space-y-2.5">
            <li><a href={socials.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${link} flex gap-3`}><MapPin size={18} className="mt-0.5 shrink-0 text-accent" /><span>{socials.address}</span></a></li>
            <li><a href={`mailto:${socials.email}`} className={`${link} flex gap-3`}><Mail size={18} className="mt-0.5 shrink-0 text-accent" />{socials.email}</a></li>
            <li><a href={`tel:${socials.phone.replace(/\s+/g, "")}`} className={`${link} flex gap-3`}><Phone size={18} className="mt-0.5 shrink-0 text-accent" />{socials.phone}</a></li>
          </ul>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-black/40 px-6 py-3.5 text-center text-sm text-accent">
        <span>© {year} Copyright: Innovation Club, CMRIT</span>
        <Link href="/admin" className="rounded-full border border-accent/40 px-3 py-0.5 text-xs font-semibold tracking-wider text-accent/80 uppercase transition hover:border-accent hover:text-accent">Admin</Link>
      </div>
    </footer>
  );
}
