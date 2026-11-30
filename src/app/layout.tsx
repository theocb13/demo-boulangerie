import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/dm-serif-display";
import "@fontsource/dm-serif-display/400-italic.css";
import "./globals.css";
import { bakery, photos } from "@/lib/data";

const title = "Les Mies Dorées — Boulangerie artisanale à Toulon (site de démonstration)";
const description =
  "Pains au levain, viennoiseries pur beurre et gâteaux à commander en ligne. Démo de site vitrine pour une boulangerie fictive, réalisée par Théo, développeur web freelance.";

export const metadata: Metadata = {
  metadataBase: new URL(bakery.url),
  title,
  description,
  applicationName: bakery.name,
  authors: [{ name: "Théo" }],
  creator: "Théo",
  keywords: ["boulangerie", "boulangerie Toulon", "pain au levain", "commande gâteau", "site vitrine", "démo", "développeur freelance"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: `${bakery.name} (démo)`,
    title,
    description,
    images: [{ url: `${photos.levain.src}?w=1200&h=630&fit=crop&q=70&auto=format`, width: 1200, height: 630, alt: photos.levain.alt }],
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#fbf7f0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="antialiased">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
