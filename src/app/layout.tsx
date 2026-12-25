import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Poppins } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SocialRail } from "@/components/social-rail";
import { ContentProvider } from "@/components/content-provider";
import { getContent } from "@/lib/content";
import { site } from "@/lib/data";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-poppins", display: "swap" });
const bebas = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--font-bebas", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.shortName}: Bright ideas, built for real impact`, template: `%s · ${site.shortName}` },
  description: site.description,
  keywords: ["Innovation Club", "CMRIT", "CMR Institute of Technology", "Social Hackathon", "hackathon Bengaluru", "student club"],
  openGraph: { type: "website", siteName: site.shortName, locale: "en_IN", url: "/" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0a0a0a" };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const content = await getContent();
  const s = content.settings;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.shortName,
    url: site.url,
    logo: `${site.url}/brand/logo-full.png`,
    email: s.email,
    sameAs: [s.instagram, s.linkedin],
    parentOrganization: { "@type": "CollegeOrUniversity", name: site.college, address: s.address },
  };
  return (
    <html lang="en" className={`${poppins.variable} ${bebas.variable}`}>
      <body>
        <a href="#main" className="sr-only z-[80] rounded-md bg-accent px-4 py-2 text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <ContentProvider value={content}>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <SocialRail />
        </ContentProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
