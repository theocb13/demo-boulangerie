import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import OpenStatus from "@/components/OpenStatus";
import CakeOrder from "@/components/CakeOrder";
import AccessMap from "@/components/AccessMap";
import { bakery, bakes, openingHours, photos, productCategories, reviews, timeline } from "@/lib/data";
import { fmtTime } from "@/lib/format";

const keywords = ["Levain naturel", "Farines du Sud", "Pur beurre AOP", "Façonné à la main", "Cuisson sur sole", "Fruits du marché"];

const stats = [
  { value: "36 h", label: "de fermentation pour nos pains au levain" },
  { value: "4", label: "meuniers partenaires dans le Sud" },
  { value: "0", label: "additif ni améliorant" },
  { value: "3", label: "fournées par jour" },
];

const gallery = [
  { ...photos.rayons, cls: "md:col-span-2 md:row-span-2" },
  { ...photos.patisseries, cls: "" },
  { ...photos.gourmandises, cls: "" },
  { ...photos.pains, cls: "col-span-2" },
];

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

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <p className="bg-crust px-5 py-2 text-center text-[13px] text-flour/85">
        Site de démonstration réalisé par <strong className="text-flour">Théo</strong>, développeur web freelance · entreprise fictive
      </p>

      <Header />

      <main id="top">
        {/* Héros */}
        <section className="paper relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pt-8 pb-16 md:px-8 md:pt-14 md:pb-24 lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] lg:gap-14">
            <div className="flex flex-col gap-7">
              <div>
                <OpenStatus />
              </div>
              <h1 className="font-display text-[3.3rem] leading-[0.98] sm:text-7xl lg:text-[6.2rem]">
                Le bon pain, <span className="text-rust italic">chaque matin.</span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-muted md:text-xl">
                Pains au levain, viennoiseries pur beurre et pâtisseries de saison, pétris la nuit et cuits sur sole dans notre fournil du Mourillon.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#carte" className="group inline-flex items-center gap-2 rounded-full bg-crust px-7 py-4 font-bold text-flour transition-colors hover:bg-rust">
                  Découvrir la carte
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </a>
                <a href="#commander" className="rounded-full border-2 border-crust px-7 py-[14px] font-bold transition-colors hover:bg-crust hover:text-flour">
                  Commander un gâteau
                </a>
              </div>
              <div className="mt-2 flex flex-col gap-3 border-t border-crust/15 pt-6">
                <p className="text-sm font-bold tracking-[0.14em] text-muted uppercase">Sorties du four</p>
                <ul className="flex flex-wrap gap-2">
                  {bakes.map((b) => (
                    <li key={b.time} className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm shadow-[0_1px_0_rgb(43_29_20/0.08)]">
                      <strong className="text-rust">{b.time}</strong>
                      <span className="text-muted">{b.what}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-[2rem] bg-wheat sm:aspect-[5/6] lg:aspect-[4/5]">
                <Image src={photos.levain.src} alt={photos.levain.alt} fill priority sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
              </div>
              {/* Macaron */}
              <div className="absolute -top-4 -left-3 flex h-32 w-32 items-center justify-center rounded-full bg-honey text-crust shadow-xl md:-left-8 md:h-36 md:w-36" aria-hidden="true">
                <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full">
                  <defs>
                    <path id="cercle" d="M50 50 m-37 0 a37 37 0 1 1 74 0 a37 37 0 1 1 -74 0" />
                  </defs>
                  <text fontSize="9.2" fontWeight="700" letterSpacing="2.6" fill="currentColor">
                    <textPath href="#cercle">FAIT MAISON ✦ LEVAIN NATUREL ✦ </textPath>
                  </text>
                </svg>
                <span className="font-display text-2xl">{bakery.founded}</span>
              </div>
              {/* Carte prix */}
              <div className="absolute right-4 -bottom-6 rounded-2xl bg-white px-5 py-4 shadow-xl md:-right-6">
                <p className="text-xs font-bold tracking-[0.14em] text-muted uppercase">La tradition</p>
                <p className="flex items-baseline gap-2">
                  <span className="font-display text-3xl">1,30 €</span>
                  <span className="text-sm text-muted">croustillante jusqu&apos;au soir</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bandeau défilant */}
        <div className="overflow-hidden bg-crust py-5 text-honey" aria-hidden="true">
          <div className="marquee flex w-max gap-10 font-display text-2xl md:text-3xl">
            {[...keywords, ...keywords].map((k, i) => (
              <span key={i} className="flex items-center gap-10 whitespace-nowrap">
                {k}
                <span className="text-base text-flour/60">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* La carte */}
        <section id="carte" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="reveal mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="flex max-w-2xl flex-col gap-4">
              <p className="eyebrow text-rust">La carte</p>
              <h2 className="font-display text-5xl leading-[1.02] md:text-7xl">Tout est fait ici, chaque jour.</h2>
            </div>
            <p className="max-w-sm text-lg text-muted">La sélection change au fil des saisons et de l&apos;humeur du boulanger. Prix à l&apos;unité.</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {productCategories.map((cat) => {
              const ph = photos[cat.photo];
              return (
                <article key={cat.id} className="reveal group flex flex-col overflow-hidden rounded-[2rem] bg-white shadow-[0_1px_0_rgb(43_29_20/0.06)]">
                  <div className="relative aspect-[16/10] overflow-hidden bg-wheat">
                    <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-6 md:p-8">
                    <h3 className="font-display text-4xl">{cat.label}</h3>
                    <p className="text-[15px] leading-relaxed text-muted">{cat.intro}</p>
                    <ul className="mt-4 flex flex-col gap-3">
                      {cat.products.map((p) => (
                        <li key={p.name} className="flex items-baseline gap-2 text-[15px]">
                          <span className="font-semibold">{p.name}</span>
                          {p.note && <span className="text-sm text-muted">({p.note})</span>}
                          <span className="leader" aria-hidden="true" />
                          <span className="font-bold whitespace-nowrap">{p.price}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Spécialité */}
          <div className="reveal mt-6 grid overflow-hidden rounded-[2rem] bg-wheat md:grid-cols-2">
            <div className="relative min-h-72 md:min-h-full">
              <Image src={photos.miches.src} alt={photos.miches.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col gap-5 p-8 md:p-12">
              <p className="eyebrow text-rust">La spécialité de la maison</p>
              <h3 className="font-display text-4xl leading-tight md:text-5xl">Le grand pain de campagne au levain</h3>
              <p className="text-lg leading-relaxed text-muted">
                36 heures de fermentation, trois farines de meuniers varois et une croûte épaisse, presque caramélisée. Il se garde une semaine, et se vend aussi au poids.
              </p>
              <p className="flex items-baseline gap-3">
                <span className="font-display text-4xl">4,20 €</span>
                <span className="text-muted">les 800 g · tous les jours</span>
              </p>
            </div>
          </div>
        </section>

        {/* Le fournil */}
        <section id="fournil" className="bg-crust text-flour">
          <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
            <div className="reveal mb-16 flex max-w-3xl flex-col gap-4">
              <p className="eyebrow text-honey">Le fournil, heure par heure</p>
              <h2 className="font-display text-5xl leading-[1.02] md:text-7xl">La nuit, on pétrit. Le matin, on partage.</h2>
            </div>
            <ol className="grid gap-12 md:grid-cols-3 md:gap-8">
              {timeline.map((t) => {
                const p = photos[t.photo];
                return (
                  <li key={t.time} className="reveal flex flex-col gap-5">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-muted">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                      <span className="absolute top-4 left-4 rounded-full bg-honey px-4 py-1.5 font-display text-xl text-crust">{t.time}</span>
                    </div>
                    <h3 className="font-display text-3xl">{t.title}</h3>
                    <p className="leading-relaxed text-flour/80">{t.text}</p>
                  </li>
                );
              })}
            </ol>
            <dl className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-flour/15 pt-12 md:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="reveal flex flex-col-reverse justify-end">
                  <dt className="mt-2 max-w-[14rem] text-flour/75">{s.label}</dt>
                  <dd className="font-display text-5xl text-honey md:text-6xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Avis */}
        <section id="avis" className="paper">
          <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
            <div className="reveal mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="flex max-w-2xl flex-col gap-4">
                <p className="eyebrow text-rust">Le mot des habitués</p>
                <h2 className="font-display text-5xl leading-[1.02] md:text-7xl">Ils reviennent chaque matin.</h2>
              </div>
              <p className="text-sm text-muted">Avis fictifs, rédigés pour la démonstration.</p>
            </div>
            <ul className="grid gap-6 md:grid-cols-3">
              {reviews.map((r, i) => (
                <li key={r.name} className={`reveal flex flex-col gap-6 rounded-[2rem] bg-white p-8 shadow-[0_1px_0_rgb(43_29_20/0.06)] ${i === 1 ? "md:-translate-y-6 md:bg-rust md:text-white" : ""}`}>
                  <span aria-hidden="true" className={`font-display text-7xl leading-none ${i === 1 ? "md:text-honey" : "text-rust"}`}>“</span>
                  <blockquote className="-mt-8 text-lg leading-relaxed">{r.text}</blockquote>
                  <p className={`mt-auto border-t pt-5 ${i === 1 ? "border-crust/10 md:border-white/25" : "border-crust/10"}`}>
                    <span className="block font-bold">{r.name}</span>
                    <span className={`text-sm ${i === 1 ? "text-muted md:text-white/75" : "text-muted"}`}>{r.product}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Commande de gâteaux */}
        <section id="commander" className="bg-wheat/60">
          <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
            <div className="reveal mb-12 grid items-end gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
              <div className="flex flex-col gap-4">
                <p className="eyebrow text-rust">Commande en ligne</p>
                <h2 className="font-display text-5xl leading-[1.02] md:text-7xl">Un gâteau pour une occasion&nbsp;?</h2>
                <p className="max-w-xl text-lg text-muted">Commandez au moins 48 h à l&apos;avance et retirez-le en boutique au créneau de votre choix. Sans appel, sans attente.</p>
              </div>
              <div className="relative hidden aspect-[3/2] overflow-hidden rounded-[2rem] bg-wheat md:block">
                <Image src={photos.tarte.src} alt={photos.tarte.alt} fill sizes="35vw" className="object-cover" />
              </div>
            </div>
            <CakeOrder />
          </div>
        </section>

        {/* Galerie */}
        <section aria-labelledby="galerie-titre" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="reveal mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 id="galerie-titre" className="font-display text-5xl leading-[1.02] md:text-7xl">Dans notre vitrine.</h2>
            <p className="text-muted">Passez nous voir, ça sent bon dès le trottoir.</p>
          </div>
          <ul className="grid auto-rows-[170px] grid-cols-2 gap-3 md:auto-rows-[250px] md:grid-cols-4 md:gap-4">
            {gallery.map((g) => (
              <li key={g.src} className={`reveal relative overflow-hidden rounded-3xl bg-wheat ${g.cls}`}>
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 hover:scale-105" />
              </li>
            ))}
          </ul>
        </section>

        {/* Infos */}
        <section id="infos" className="border-t border-crust/10 bg-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
            <div className="reveal flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <p className="eyebrow text-rust">Horaires & accès</p>
                <h2 className="font-display text-5xl leading-[1.02] md:text-7xl">On vous attend.</h2>
              </div>
              <AccessMap label={bakery.address} landmarks={["Les Mies Dorées", "Plage du Mourillon"]} />
              <ul className="grid gap-4 text-[15px] text-muted sm:grid-cols-3">
                <li><strong className="block text-crust">Stationnement</strong>Arrêt minute devant la boutique.</li>
                <li><strong className="block text-crust">Paiement</strong>Carte, sans contact, titres-restaurant.</li>
                <li><strong className="block text-crust">Le dimanche</strong>Ouvert le matin, jusqu&apos;à 13 h.</li>
              </ul>
            </div>
            <div className="reveal flex flex-col gap-6 lg:pt-32">
              <OpenStatus />
              <div className="rounded-[2rem] bg-flour p-6 md:p-8">
                <h3 className="mb-4 font-display text-3xl">Horaires</h3>
                <table className="w-full text-[15px]">
                  <caption className="sr-only">Horaires d&apos;ouverture</caption>
                  <tbody className="divide-y divide-crust/10">
                    {openingHours.map((o) => (
                      <tr key={o.day}>
                        <th scope="row" className="py-3 text-left font-semibold">{o.day}</th>
                        <td className={`py-3 text-right ${o.hours ? "" : "text-muted"}`}>
                          {o.hours ? `${fmtTime(o.hours[0])} – ${fmtTime(o.hours[1])}` : "Fermé"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <address className="flex flex-col gap-1 text-lg not-italic">
                <span>{bakery.address}</span>
                <a href={bakery.phoneHref} className="font-bold hover:text-rust">{bakery.phone}</a>
                <a href={`mailto:${bakery.email}`} className="hover:text-rust">{bakery.email}</a>
              </address>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-crust text-flour">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-16 pb-10 md:grid-cols-2 md:px-8 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <p className="font-display text-4xl">{bakery.name}</p>
            <p className="max-w-xs text-flour/70">Boulangerie-pâtisserie artisanale au Mourillon, à {bakery.city}. Levain naturel et farines du Sud depuis {bakery.founded}.</p>
            <div role="group" className="flex gap-3" aria-label="Réseaux sociaux (démo)">
              {[
                { n: "Instagram", d: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h.01" },
                { n: "Facebook", d: "M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H6.5v3.5H9V21h3.5v-8.5h2.7l.5-3.5h-3.2V6.8c0-.5.4-.8.8-.8H15Z" },
              ].map((s) => (
                <span key={s.n} title={`${s.n} (démo)`} className="flex h-11 w-11 items-center justify-center rounded-full border border-flour/20 text-flour/80">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={s.d} /></svg>
                  <span className="sr-only">{s.n} (démo)</span>
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-4 text-sm font-bold tracking-[0.14em] text-flour/60 uppercase">La boulangerie</p>
            <ul className="flex flex-col gap-2.5">
              <li><a href="#carte" className="hover:text-honey">La carte</a></li>
              <li><a href="#fournil" className="hover:text-honey">Le fournil</a></li>
              <li><a href="#avis" className="hover:text-honey">Avis</a></li>
              <li><a href="#commander" className="hover:text-honey">Commander un gâteau</a></li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-sm font-bold tracking-[0.14em] text-flour/60 uppercase">Horaires</p>
            <ul className="flex flex-col gap-2.5 text-flour/85">
              <li>Mar – sam : 6 h 30 – 19 h 30</li>
              <li>Dimanche : 7 h – 13 h</li>
              <li className="text-flour/60">Lundi : fermé</li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-sm font-bold tracking-[0.14em] text-flour/60 uppercase">Contact</p>
            <address className="flex flex-col gap-2.5 text-flour/85 not-italic">
              <span>{bakery.address}</span>
              <a href={bakery.phoneHref} className="hover:text-honey">{bakery.phone}</a>
              <a href={`mailto:${bakery.email}`} className="hover:text-honey">{bakery.email}</a>
            </address>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col gap-4 border-t border-flour/15 py-8 text-sm text-flour/70 md:flex-row md:items-center md:justify-between">
            <p>
              <strong className="font-bold text-flour">Site de démonstration réalisé par Théo</strong>, développeur web freelance. Les Mies Dorées est une entreprise fictive : adresse, téléphone et avis sont inventés.
            </p>
            <Link href="/mentions-legales" className="shrink-0 underline underline-offset-4 hover:text-flour">Mentions légales</Link>
          </div>
          <p className="pb-10 text-xs leading-relaxed text-flour/60">
            Photos : Unsplash —{" "}
            {Object.values(photos).map((p, i, arr) => (
              <span key={p.page}>
                <a href={p.page} className="underline underline-offset-2 hover:text-flour">{p.credit}</a>
                {i < arr.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </div>
      </footer>
    </>
  );
}
