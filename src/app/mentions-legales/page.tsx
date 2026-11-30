import type { Metadata } from "next";
import Link from "next/link";
import { bakery } from "@/lib/data";

export const metadata: Metadata = {
  title: `Mentions légales — ${bakery.name} (démo)`,
  description: "Mentions légales du site de démonstration Les Mies Dorées, boulangerie fictive.",
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegales() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-20 md:px-8 md:py-28">
      <Link href="/" className="text-sm font-semibold text-rust hover:underline">← Retour au site</Link>
      <h1 className="mt-6 font-display text-4xl tracking-tight md:text-6xl">Mentions légales</h1>
      <div className="mt-10 flex flex-col gap-8 text-lg leading-relaxed text-muted">
        <section>
          <h2 className="mb-2 font-display text-2xl text-crust">Site de démonstration</h2>
          <p>
            Ce site présente une boulangerie <strong className="text-crust">fictive</strong>. Il a été conçu et développé par Théo, développeur web freelance, pour illustrer son travail. Le nom, l&apos;adresse, le téléphone, les produits, les prix et les avis sont inventés. Aucune commande n&apos;est enregistrée et aucune donnée saisie n&apos;est envoyée.
          </p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-2xl text-crust">Hébergement</h2>
          <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.</p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-2xl text-crust">Photographies</h2>
          <p>Photos issues d&apos;Unsplash, utilisées selon la licence Unsplash. Les crédits figurent en bas de la page d&apos;accueil.</p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-2xl text-crust">Données personnelles</h2>
          <p>Ce site ne dépose aucun cookie de suivi et ne collecte aucune donnée personnelle.</p>
        </section>
      </div>
    </main>
  );
}
