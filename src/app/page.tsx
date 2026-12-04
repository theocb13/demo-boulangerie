import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import OpenStatus from "@/components/OpenStatus";
import CakeOrder from "@/components/CakeOrder";
import AccessMap from "@/components/AccessMap";
import Fournees, { NextBake } from "@/components/Fournees";
import Vitrine from "@/components/Vitrine";
import BreadOfDay from "@/components/BreadOfDay";
import { Stamp, Wheat } from "@/components/Logo";
import { bakery, openingHours, photos, reviews, timeline } from "@/lib/data";
import { fmtTime } from "@/lib/format";

const keywords = ["Levain naturel", "Farines du Sud", "Pur beurre AOP", "Façonné à la main", "Cuit sur sole", "Fruits du marché"];

const stats = [
  { value: "36 h", label: "de fermentation pour nos pains au levain" },
  { value: "4", label: "meuniers partenaires dans le Sud" },
  { value: "0", label: "additif ni améliorant" },
  { value: "5", label: "fournées par jour" },
];

const noteColors = ["bg-rose", "bg-butter", "bg-mint"];
const noteRot = ["-3deg", "2deg", "-1.5deg"];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: `${bakery.name} (démo)`,
  description: "Site de démonstration d'une boulangerie fictive, réalisé par Théo, développeur web freelance.",
  url: bakery.url,
  image: `${photos.levain.src}?w=1200&q=70&auto=format`,
  telephone: "+33123456789",
  priceRange: "€",
  servesCuisine: "Boulangerie française",
  address: {
    "@type": "PostalAddress",
    streetAddress: bakery.street,
    postalCode: bakery.postalCode,
    addressLocality: bakery.city,
    addressCountry: "FR",
  },
  openingHoursSpecification: openingHours
    .filter((o) => o.hours)
    .map((o) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][o.dow]}`,
      opens: o.hours![0],
      closes: o.hours![1],
    })),
};

function Wave({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 60" preserveAspectRatio="none" className={`block h-8 w-full md:h-14 ${flip ? "rotate-180" : ""} ${className}`}>
      <path d="M0 30 C 120 0 240 0 360 30 S 600 60 720 30 S 960 0 1080 30 S 1320 60 1440 30 V60 H0Z" fill="currentColor" />
    </svg>
  );
}

function Title({ hand, children, light }: { hand: string; children: React.ReactNode; light?: boolean }) {
  return (
    <div className="reveal mb-10 flex flex-col gap-1 md:mb-14">
      <p className={`hand -rotate-2 text-3xl md:text-4xl ${light ? "text-butter" : "text-tomate"}`}>{hand}</p>
      <h2 className="chunky text-[3.25rem] md:text-[6rem]">{children}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <Header />

      <main id="top">
        {/* Héros */}
        <section className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-10 pb-20 md:pt-16 lg:grid-cols-[1.1fr_1fr] lg:pb-28">
          <div className="flex flex-col gap-7">
            <p className="hand pop -rotate-2 text-3xl text-tomate">Bonjour le Mourillon !</p>
            <h1 className="chunky pop text-[clamp(3.6rem,13vw,7.6rem)]" style={{ animationDelay: "80ms" }}>
              Du pain{" "}
              <span className="relative inline-block">
                chaud
                <svg aria-hidden="true" viewBox="0 0 200 20" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-4 w-full text-butter md:h-5">
                  <path d="M3 14 C 50 4, 120 4, 197 10" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
                </svg>
              </span>
              <br />à chaque fournée.
            </h1>
            <p className="pop max-w-md text-lg leading-relaxed md:text-xl" style={{ animationDelay: "160ms" }}>
              Levain naturel, beurre AOP et farines du Sud. On pétrit la nuit, on cuit sur sole cinq fois par jour, et on vous met votre pain de côté.
            </p>
            <div className="pop rounded-2xl border-2 border-dashed border-bleu/30 bg-white/70 px-4 py-3" style={{ animationDelay: "220ms" }}>
              <NextBake compact />
            </div>
            <div className="pop flex flex-wrap gap-3" style={{ animationDelay: "280ms" }}>
              <a href="#vitrine" className="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-bleu bg-tomate px-7 text-lg font-bold text-white shadow-[0_5px_0_var(--color-bleu)] transition-[transform,box-shadow] hover:translate-y-0.5 hover:shadow-[0_2px_0_var(--color-bleu)]">
                Réserver mon sachet <span aria-hidden="true">→</span>
              </a>
              <a href="#gateaux" className="inline-flex min-h-14 items-center rounded-full border-2 border-bleu bg-cream px-7 text-lg font-bold transition-colors hover:bg-butter">
                Commander un gâteau
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[340px] md:max-w-[520px]">
            <div className="relative aspect-square overflow-hidden rounded-full border-4 border-bleu bg-butter">
              <Image src={photos.croissants.src} alt={photos.croissants.alt} fill priority sizes="(min-width: 1024px) 520px, 90vw" className="object-cover" />
            </div>
            <Stamp text="PÉTRI À LA MAIN · CUIT SUR SOLE · " className="absolute -bottom-4 -left-2 h-32 w-32 rounded-full border-4 border-bleu bg-butter text-bleu md:h-40 md:w-40" />
            <span className="sticker absolute top-4 -right-1 rounded-full border-2 border-bleu bg-rose px-4 py-2 font-bold md:top-8 md:-right-6" style={{ "--r": "8deg" } as React.CSSProperties}>
              Pur beurre AOP
            </span>
            <span className="sticker absolute right-2 bottom-10 rounded-2xl border-2 border-bleu bg-mint px-4 py-2 text-center leading-tight font-bold md:-right-8" style={{ "--r": "-7deg" } as React.CSSProperties}>
              <span className="chunky block text-3xl">36 h</span>de levain
            </span>
          </div>
        </section>

        {/* Bandeau */}
        <div className="text-bleu" aria-hidden="true">
          <Wave />
          <div className="overflow-hidden bg-bleu py-4 text-cream">
            <div className="marquee flex w-max items-center gap-8">
              {[...keywords, ...keywords].map((k, i) => (
                <span key={i} className="chunky flex items-center gap-8 text-3xl whitespace-nowrap md:text-4xl">
                  {k}
                  <Wheat className="h-7 w-7 text-butter" />
                </span>
              ))}
            </div>
          </div>
          <Wave flip />
        </div>

        {/* Fournées */}
        <section id="fournees" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <Title hand="en direct du fournil">Ça sort du four à…</Title>
          <Fournees />
          <div className="mt-20">
            <h3 className="chunky mb-2 text-4xl md:text-5xl">Le pain du jour</h3>
            <BreadOfDay />
          </div>
        </section>

        {/* Vitrine */}
        <section id="vitrine" className="bg-white">
          <div className="text-cream"><Wave flip className="text-cream" /></div>
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <Title hand="sans faire la queue">On vous le garde au chaud.</Title>
              <ol className="reveal mb-14 flex max-w-xs flex-col gap-2 text-[15px] font-semibold">
                {["Remplissez votre sachet", "Choisissez l'heure de passage", "Payez en boutique, c'est prêt"].map((t, i) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-butter font-bold">{i + 1}</span>
                    {t}
                  </li>
                ))}
              </ol>
            </div>
            <Vitrine />
          </div>
          <div className="text-cream"><Wave /></div>
        </section>

        {/* Gâteaux */}
        <section id="gateaux" className="vichy">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <div className="reveal mx-auto mb-12 max-w-3xl -rotate-1 rounded-[2rem] border-2 border-bleu bg-cream p-6 text-center shadow-[0_8px_0_var(--color-bleu)] md:p-10">
              <p className="hand text-3xl text-tomate md:text-4xl">pour les grandes occasions</p>
              <h2 className="chunky text-5xl md:text-7xl">Un gâteau sur commande ?</h2>
              <p className="mx-auto mt-4 max-w-lg text-lg">Anniversaire, baptême, galette des rois : commandez 48 h à l&apos;avance, on s&apos;occupe du reste. Message sur le gâteau offert.</p>
            </div>
            <CakeOrder />
          </div>
        </section>

        {/* Le fournil */}
        <section id="fournil" className="bg-bleu text-cream">
          <div className="text-white"><Wave flip /></div>
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <Title light hand="pendant que vous dormez">La nuit, on pétrit.</Title>
            <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
              {timeline.map((t, i) => {
                const p = photos[t.photo];
                return (
                  <li key={t.title} className={`reveal flex flex-col gap-4 ${i === 1 ? "md:mt-16" : ""}`}>
                    <div className="arch relative aspect-[3/4] overflow-hidden border-4 border-cream bg-bleu-deep">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                      <span className="chunky absolute bottom-4 left-4 rounded-full bg-butter px-4 py-1 text-2xl text-bleu">{t.time}</span>
                    </div>
                    <h3 className="chunky text-4xl">{t.title}</h3>
                    <p className="leading-relaxed text-cream/85">{t.text}</p>
                  </li>
                );
              })}
            </ol>
            <dl className="mt-20 grid grid-cols-2 gap-4 md:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="reveal flex flex-col-reverse justify-end gap-1 rounded-[1.5rem] bg-bleu-deep p-5">
                  <dt className="text-sm text-cream/80">{s.label}</dt>
                  <dd className="chunky text-6xl text-butter">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="text-cream"><Wave /></div>
        </section>

        {/* Avis */}
        <section id="avis" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <Title hand="petits mots du comptoir">Ils reviennent chaque matin.</Title>
          <ul className="grid gap-8 md:grid-cols-3">
            {reviews.map((r, i) => (
              <li key={r.name} className={`sticker reveal relative flex flex-col gap-5 rounded-sm p-7 shadow-[0_12px_24px_-12px_rgb(20_42_112/0.45)] ${noteColors[i]}`} style={{ "--r": noteRot[i] } as React.CSSProperties}>
                <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2 bg-white/70" />
                <p className="text-lg leading-relaxed font-medium">« {r.text} »</p>
                <p className="mt-auto">
                  <span className="hand block text-3xl">{r.name}</span>
                  <span className="text-sm font-semibold text-bleu/80">{r.product}</span>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-sm text-bleu/60">Avis fictifs, rédigés pour la démonstration.</p>
        </section>

        {/* Infos */}
        <section id="infos" className="bg-butter">
          <div className="text-cream"><Wave flip /></div>
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:py-24 lg:grid-cols-[1.2fr_1fr]">
            <div className="flex flex-col gap-6">
              <Title hand="au coin de la rue">On vous attend.</Title>
              <AccessMap label={bakery.address} landmarks={["Les Mies Dorées", "Plage du Mourillon"]} />
            </div>
            <div className="flex flex-col gap-6 lg:pt-24">
              <OpenStatus />
              <div className="scallop-b rounded-t-[1.5rem] bg-cream p-6 pb-10 ring-2 ring-bleu">
                <h3 className="chunky mb-3 text-4xl">Horaires</h3>
                <table className="w-full">
                  <caption className="sr-only">Horaires d&apos;ouverture</caption>
                  <tbody>
                    {openingHours.map((o) => (
                      <tr key={o.day} className="border-b-2 border-dotted border-bleu/20 last:border-0">
                        <th scope="row" className="py-2.5 text-left font-bold">{o.day}</th>
                        <td className={`py-2.5 text-right tabular-nums ${o.hours ? "" : "text-bleu/60"}`}>
                          {o.hours ? `${fmtTime(o.hours[0])} – ${fmtTime(o.hours[1])}` : "Fermé"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <address className="flex flex-col gap-1 text-lg not-italic">
                <span className="font-bold">{bakery.address}</span>
                <a href={bakery.phoneHref} className="underline-offset-4 hover:underline">{bakery.phone}</a>
                <a href={`mailto:${bakery.email}`} className="underline-offset-4 hover:underline">{bakery.email}</a>
              </address>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-bleu-deep text-cream">
        <div className="bg-butter text-bleu-deep"><Wave /></div>
        <div className="mx-auto max-w-6xl px-5 pt-14">
          <div className="flex flex-col items-center gap-6 text-center">
            <Stamp text="LES MIES DORÉES · DEPUIS 1998 · " className="h-28 w-28 rounded-full bg-butter text-bleu" />
            <p aria-hidden="true" className="chunky text-[15vw] leading-[0.8] md:text-[9rem]">Les Mies Dorées</p>
            <p className="max-w-md text-cream/75">Boulangerie-pâtisserie artisanale au Mourillon, à {bakery.city}. Levain naturel et farines du Sud depuis {bakery.founded}.</p>
            <nav aria-label="Pied de page" className="flex flex-wrap justify-center gap-2">
              {[["#fournees", "Fournées"], ["#vitrine", "La vitrine"], ["#gateaux", "Gâteaux"], ["#fournil", "Le fournil"], ["#infos", "Infos"]].map(([h, l]) => (
                <a key={h} href={h} className="rounded-full border-2 border-cream/25 px-4 py-2 font-semibold hover:border-butter hover:text-butter">{l}</a>
              ))}
            </nav>
          </div>
          <div className="mt-14 flex flex-col gap-4 border-t border-cream/15 py-8 text-sm text-cream/70 md:flex-row md:items-center md:justify-between">
            <p>
              <strong className="font-bold text-cream">Site de démonstration réalisé par <a href="https://theo-dev-silk.vercel.app" className="underline underline-offset-4">Théo</a></strong>, développeur web freelance. Les Mies Dorées est une entreprise fictive : adresse, téléphone et avis sont inventés.
            </p>
            <Link href="/mentions-legales" className="shrink-0 underline underline-offset-4 hover:text-cream">Mentions légales</Link>
          </div>
          <p className="pb-10 text-xs leading-relaxed text-cream/60">
            Photos : Unsplash —{" "}
            {Object.values(photos).map((p, i, arr) => (
              <span key={p.page}>
                <a href={p.page} className="underline underline-offset-2 hover:text-cream">{p.credit}</a>
                {i < arr.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </div>
      </footer>

      {/* Badge démo */}
      <a href="https://theo-dev-silk.vercel.app" className="fixed bottom-4 left-4 z-20 hidden rounded-full border-2 border-bleu bg-butter px-3.5 py-2 text-xs font-bold md:block hover:underline">
        Démo · site réalisé par Théo
      </a>
    </>
  );
}
