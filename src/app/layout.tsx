import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { bakery, photos } from "@/lib/data";

// Polices auto-hébergées et préchargées : Bricolage Grotesque (titres), Figtree (texte), Caveat (mots manuscrits).
const bricolage = localFont({
  src: "../../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});
const figtree = localFont({
  src: "../../node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2",
  variable: "--font-figtree",
  weight: "300 900",
  display: "swap",
});
const caveat = localFont({
  src: "../../node_modules/@fontsource-variable/caveat/files/caveat-latin-wght-normal.woff2",
  variable: "--font-caveat",
  weight: "400 700",
  display: "swap",
  preload: false,
});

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
  themeColor: "#fff5e1",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${bricolage.variable} ${figtree.variable} ${caveat.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
