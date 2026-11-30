import Image from "next/image";
import Header from "@/components/Header";
import OpenStatus from "@/components/OpenStatus";
import CakeOrder from "@/components/CakeOrder";
import { bakery, openingHours, photos, productCategories } from "@/lib/data";
import { fmtTime } from "@/lib/format";

const promises = [
  { title: "Levain naturel", text: "Des pains à fermentation lente, plus digestes et qui se gardent plusieurs jours." },
  { title: "Farines de la région", text: "Achetées en direct à des meuniers du Sud, sans additifs." },
  { title: "Pur beurre AOP", text: "Toutes nos viennoiseries sont feuilletées à la main, sur place." },
];

const gallery = [photos.patisseries, photos.gourmandises, photos.pains, photos.boutique];

export default function Home() {
  return (
    <>
      <div className="bg-crust px-5 py-2.5 text-center text-sm text-flour">
        Site de démonstration réalisé par <a href="https://exemple.fr" className="font-bold underline underline-offset-2">Théo.dev</a> · entreprise fictive
      </div>

      <Header />

      <main id="top">
        {/* Hero */}
        <section className="relative isolate overflow-hidden">
          <Image src={photos.vitrine.src} alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
          <div className="absolute inset-0 -z-10 bg-crust/60" aria-hidden="true" />
          <div className="mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end gap-7 px-5 pt-32 pb-16 text-flour md:px-8 md:pb-24">
            <OpenStatus tone="dark" />
            <p className="text-sm font-bold tracking-[0.16em] uppercase">{bakery.tagline} · {bakery.city}</p>
            <h1 className="max-w-3xl font-display text-5xl leading-[1.02] md:text-7xl lg:text-8xl">Le bon pain, chaque matin.</h1>
            <p className="max-w-xl text-lg leading-relaxed text-flour/90 md:text-xl">
              Pains au levain, viennoiseries pur beurre et pâtisseries de saison, faits sur place depuis le fournil du quartier.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#commander" className="rounded-full bg-rust px-7 py-4 font-bold text-white transition-colors hover:bg-rust-dark">
                Commander un gâteau
              </a>
              <a href="#produits" className="rounded-full bg-flour px-7 py-4 font-bold text-crust hover:bg-wheat">
                Voir nos produits
              </a>
            </div>
          </div>
        </section>

        {/* Engagements */}
        <section aria-label="Nos engagements" className="border-b border-crust/10 bg-wheat/50">
          <ul className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3 md:px-8">
            {promises.map((p) => (
              <li key={p.title} className="flex flex-col gap-2">
                <p className="font-display text-2xl">{p.title}</p>
                <p className="leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Produits */}
        <section id="produits" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="mb-12 flex max-w-2xl flex-col gap-3">
            <p className="text-sm font-bold tracking-[0.14em] text-rust uppercase">Nos produits</p>
            <h2 className="font-display text-4xl md:text-6xl">Tout est fait ici, chaque jour.</h2>
            <p className="text-lg text-muted">Un aperçu de la vitrine. La sélection change selon les saisons et l&apos;humeur du boulanger.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {productCategories.map((cat) => {
              const ph = photos[cat.photo];
              return (
                <article key={cat.id} className="flex flex-col overflow-hidden rounded-3xl border border-crust/10 bg-white">
                  <div className="relative aspect-[4/3] bg-wheat">
                    <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <h3 className="font-display text-3xl">{cat.label}</h3>
                    <p className="text-[15px] leading-relaxed text-muted">{cat.intro}</p>
                    <ul className="mt-auto divide-y divide-crust/10 border-t border-crust/10">
                      {cat.products.map((p) => (
                        <li key={p.name} className="flex items-baseline justify-between gap-4 py-3 text-[15px]">
                          <span>
                            <span className="font-semibold">{p.name}</span>
                            {p.note && <span className="text-muted"> · {p.note}</span>}
                          </span>
                          <span className="font-bold whitespace-nowrap">{p.price}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Savoir-faire */}
        <section id="savoir-faire" className="bg-crust text-flour">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-muted">
              <Image src={photos.petrissage.src} alt={photos.petrissage.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col gap-6">
              <p className="text-sm font-bold tracking-[0.14em] text-wheat uppercase">Savoir-faire</p>
              <h2 className="font-display text-4xl md:text-6xl">La nuit, on pétrit. Le matin, on partage.</h2>
              <p className="text-lg leading-relaxed text-flour/85">
                Notre journée commence à 2 heures, au fournil. Le levain est rafraîchi chaque jour, la pâte repose de longues heures avant d&apos;être façonnée à la main, puis cuite sur sole.
              </p>
              <p className="text-lg leading-relaxed text-flour/85">
                Résultat : une croûte qui chante, une mie alvéolée et un goût qui ne doit rien aux améliorants.
              </p>
              <a href="#infos" className="mt-2 self-start rounded-full border border-flour/40 px-6 py-3 font-bold hover:bg-flour hover:text-crust">
                Passer nous voir
              </a>
            </div>
          </div>
        </section>

        {/* Commande de gâteaux */}
        <section id="commander" className="bg-wheat/50">
          <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <div className="mb-10 flex max-w-2xl flex-col gap-3">
              <p className="text-sm font-bold tracking-[0.14em] text-rust uppercase">Commande en ligne</p>
              <h2 className="font-display text-4xl md:text-6xl">Un gâteau pour une occasion&nbsp;?</h2>
              <p className="text-lg text-muted">Commandez au moins 48 h à l&apos;avance et retirez-le en boutique au créneau de votre choix. Sans appel, sans attente.</p>
            </div>
            <CakeOrder />
          </div>
        </section>

        {/* Galerie */}
        <section aria-labelledby="galerie-titre" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <h2 id="galerie-titre" className="mb-10 font-display text-4xl md:text-6xl">Dans notre vitrine.</h2>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {gallery.map((g, i) => (
              <li key={g.src} className={`relative overflow-hidden rounded-3xl bg-wheat ${i === 0 ? "col-span-2 row-span-2 aspect-square" : i === 3 ? "col-span-2 aspect-[2/1]" : "aspect-square"}`}>
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 hover:scale-105" />
              </li>
            ))}
          </ul>
        </section>

        {/* Infos */}
        <section id="infos" className="border-t border-crust/10 bg-white">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
            <div className="flex flex-col gap-6">
              <p className="text-sm font-bold tracking-[0.14em] text-rust uppercase">Horaires & accès</p>
              <h2 className="font-display text-4xl md:text-6xl">On vous attend.</h2>
              <div><OpenStatus /></div>
              <address className="flex flex-col gap-2 text-lg not-italic">
                <span>{bakery.address}</span>
                <a href={bakery.phoneHref} className="font-bold hover:text-rust">{bakery.phone}</a>
                <a href={`mailto:${bakery.email}`} className="hover:text-rust">{bakery.email}</a>
              </address>
              <p className="text-muted">Carte bancaire, sans contact et titres-restaurant acceptés. Stationnement minute devant la boutique.</p>
            </div>
            <div className="rounded-3xl bg-flour p-6 md:p-8">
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
          </div>
        </section>
      </main>

      <footer className="bg-crust text-flour">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-2">
              <p className="font-display text-3xl">{bakery.name}</p>
              <p className="text-sm text-flour/70">Entreprise fictive · site de démonstration</p>
            </div>
            <p className="text-sm text-flour/70">
              Conception et développement : <a href="https://exemple.fr" className="font-bold text-flour underline underline-offset-2">Théo.dev</a>
            </p>
          </div>
          <p className="border-t border-flour/15 pt-6 text-xs leading-relaxed text-flour/60">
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
