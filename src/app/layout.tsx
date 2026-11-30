import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/dm-serif-display";
import "./globals.css";

export const metadata: Metadata = {
  title: "Les Mies Dorées — Boulangerie artisanale à Toulon (démo)",
  description:
    "Démo de site vitrine pour une boulangerie : produits, horaires en direct et commande de gâteaux en ligne. Entreprise fictive.",
  // Démo d'une entreprise fictive : on évite qu'elle apparaisse dans Google.
  robots: { index: false, follow: false },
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
