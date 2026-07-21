import type { Metadata, Viewport } from "next";
import { Sora, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aleaugaz.fr"),
  title: {
    default:
      "À l'eau gaz · Chauffage, Pompe à chaleur & Climatisation · Val-de-Marne",
    template: "%s · À l'eau gaz",
  },
  description:
    "Artisan chauffagiste et plombier certifié RGE & Professionnel du Gaz à Villiers-sur-Marne (94). Installation, entretien et dépannage de pompes à chaleur, chaudières gaz, climatisation et plomberie dans le Val-de-Marne et l'est parisien. Devis gratuit.",
  keywords: [
    "chauffagiste Villiers-sur-Marne",
    "pompe à chaleur Val-de-Marne",
    "installation chaudière gaz 94",
    "climatisation réversible Val-de-Marne",
    "entretien chaudière Villiers-sur-Marne",
    "plombier Val-de-Marne",
    "dépannage chauffage 94",
    "RGE Val-de-Marne",
    "professionnel du gaz Villiers-sur-Marne",
    "chauffagiste Champigny-sur-Marne",
    "MaPrimeRénov pompe à chaleur 94",
    "rénovation salle de bain Val-de-Marne",
  ],
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: site.url,
    siteName: site.name,
    title:
      "À l'eau gaz · Chauffage, Pompe à chaleur & Climatisation · Val-de-Marne",
    description:
      "Installation, entretien et dépannage de pompes à chaleur, chaudières gaz, climatisation et plomberie dans le Val-de-Marne. Certifié RGE & Professionnel du Gaz. Devis gratuit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "À l'eau gaz · Expert confort thermique · Val-de-Marne",
    description:
      "Pompe à chaleur, chaudière gaz, climatisation et plomberie dans le Val-de-Marne et l'est parisien. Certifié RGE & Professionnel du Gaz. Devis gratuit.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a2426",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${sora.variable} ${manrope.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <noscript>
          <style>{`[data-reveal]{visibility:visible!important;opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-azure-950 focus:px-4 focus:py-2 focus:text-white"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
