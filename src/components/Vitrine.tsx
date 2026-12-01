"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { allProducts, openingHours, photos, productCategories } from "@/lib/data";
import { fmtTime, toMin } from "@/lib/format";
import { useParisNow } from "@/lib/time";

const euro = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });
const dayNames = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const toTime = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

// Retrait possible aujourd'hui (au plus tôt dans 30 min) ou au prochain jour d'ouverture.
function pickupOptions(dow: number, minutes: number) {
  const out: { label: string; slots: string[] }[] = [];
  for (let i = 0; i < 7 && out.length < 2; i++) {
    const d = (dow + i) % 7;
    const h = openingHours.find((o) => o.dow === d)?.hours;
    if (!h) continue;
    const from = i === 0 ? Math.max(toMin(h[0]), Math.ceil((minutes + 30) / 15) * 15) : toMin(h[0]);
    const slots: string[] = [];
    for (let m = from; m <= toMin(h[1]) - 15; m += 30) slots.push(toTime(m));
    if (slots.length) out.push({ label: i === 0 ? "Aujourd'hui" : i === 1 ? "Demain" : dayNames[d], slots });
  }
  return out;
}

export default function Vitrine() {
  const now = useParisNow();
  const [cat, setCat] = useState(productCategories[0].id);
  const [basket, setBasket] = useState<Record<string, number>>({});
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [done, setDone] = useState(false);

  const current = productCategories.find((c) => c.id === cat)!;
  const photo = photos[current.photo];
  const lines = allProducts.filter((p) => basket[p.id]);
  const count = lines.reduce((n, p) => n + basket[p.id], 0);
  const total = lines.reduce((n, p) => n + basket[p.id] * p.price, 0);
  const options = useMemo(() => (now ? pickupOptions(now.dow, now.minutes) : []), [now]);
  const chosen = options[day];

  const add = (id: string, d: number) =>
    setBasket((b) => {
      const n = Math.max(0, Math.min(20, (b[id] ?? 0) + d));
      const next = { ...b, [id]: n };
      if (!n) delete next[id];
      return next;
    });

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
      <div>
        <div role="tablist" aria-label="Rayons" className="mb-6 flex flex-wrap gap-2">
          {productCategories.map((c) => (
            <button
              key={c.id}
              role="tab"
              type="button"
              aria-selected={cat === c.id}
              aria-controls="vitrine-produits"
              onClick={() => setCat(c.id)}
              className={`min-h-12 rounded-full border-2 border-bleu px-5 text-lg font-bold transition-colors ${cat === c.id ? "bg-bleu text-cream" : "hover:bg-butter"}`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div id="vitrine-produits" role="tabpanel" className={`overflow-hidden rounded-[2rem] border-2 border-bleu ${current.color}`}>
          <div className="relative flex min-h-40 items-end overflow-hidden p-5 md:min-h-48 md:p-6">
            <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-bleu-deep/80 to-transparent" aria-hidden="true" />
            <p className="relative max-w-md text-lg font-semibold text-cream">{current.intro}</p>
          </div>
          <ul className="grid gap-px bg-bleu/15 sm:grid-cols-2">
            {current.products.map((p) => {
              const q = basket[p.id] ?? 0;
              return (
                <li key={p.id} className={`flex items-center justify-between gap-4 p-4 md:p-5 sm:[&:last-child:nth-child(odd)]:col-span-2 ${current.color}`}>
                  <span>
                    <span className="flex flex-wrap items-center gap-2 text-lg leading-tight font-bold">
                      {p.name}
                      {p.tag && <span className="hand -rotate-3 text-xl text-tomate">la star !</span>}
                    </span>
                    <span className="text-bleu/75">
                      {euro.format(p.price)}
                      {p.note && ` · ${p.note}`}
                    </span>
                  </span>
                  {q ? (
                    <span className="flex shrink-0 items-center gap-1 rounded-full border-2 border-bleu bg-cream p-1">
                      <button type="button" onClick={() => add(p.id, -1)} aria-label={`Retirer un ${p.name}`} className="flex h-9 w-9 items-center justify-center rounded-full text-xl font-bold hover:bg-butter">−</button>
                      <span className="w-6 text-center font-bold tabular-nums" aria-live="polite">{q}</span>
                      <button type="button" onClick={() => add(p.id, 1)} aria-label={`Ajouter un ${p.name}`} className="flex h-9 w-9 items-center justify-center rounded-full text-xl font-bold hover:bg-butter">+</button>
                    </span>
                  ) : (
                    <button type="button" onClick={() => add(p.id, 1)} aria-label={`Ajouter ${p.name} au panier`} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-bleu text-2xl font-bold text-cream transition-transform hover:scale-110 hover:bg-tomate">
                      +
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Sachet / panier */}
      <aside aria-label="Votre sachet" className="h-fit lg:sticky lg:top-28">
        <div className="rounded-[2rem] border-2 border-bleu bg-cream px-6 pt-7 pb-6 shadow-[0_8px_0_var(--color-bleu)]">
          {done ? (
            <div role="status" className="flex flex-col gap-4 text-center">
              <p className="hand text-4xl text-tomate">C&apos;est mis de côté !</p>
              <p className="text-lg">
                Merci {name.split(" ")[0]}. Votre sachet ({count} article{count > 1 ? "s" : ""}, {euro.format(total)}) vous attend {chosen?.label.toLowerCase()} à {fmtTime(slot)}.
              </p>
              <p className="rounded-2xl bg-butter px-4 py-3 text-sm">Démonstration : aucune commande n&apos;a été envoyée. Règlement en boutique.</p>
              <button
                type="button"
                onClick={() => {
                  setDone(false);
                  setBasket({});
                  setSlot("");
                }}
                className="min-h-12 rounded-full border-2 border-bleu font-bold hover:bg-butter"
              >
                Nouveau sachet
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (count && slot) setDone(true);
              }}
              className="flex flex-col gap-5"
            >
              <p className="flex items-baseline justify-between">
                <span className="chunky text-3xl">Mon sachet</span>
                <span className="font-bold tabular-nums">{count} article{count > 1 ? "s" : ""}</span>
              </p>
              {lines.length === 0 ? (
                <p className="rounded-2xl border-2 border-dashed border-bleu/30 p-5 text-center text-bleu/75">
                  Ajoutez vos pains et viennoiseries : on les met de côté, vous passez les prendre sans faire la queue.
                </p>
              ) : (
                <ul className="flex flex-col gap-2 border-b-2 border-dotted border-bleu/30 pb-4">
                  {lines.map((p) => (
                    <li key={p.id} className="flex justify-between gap-3">
                      <span>
                        <strong className="tabular-nums">{basket[p.id]} ×</strong> {p.name}
                      </span>
                      <span className="tabular-nums">{euro.format(basket[p.id] * p.price)}</span>
                    </li>
                  ))}
                  <li className="mt-2 flex items-baseline justify-between">
                    <span className="font-bold">Total</span>
                    <span className="chunky text-3xl tabular-nums" aria-live="polite">{euro.format(total)}</span>
                  </li>
                </ul>
              )}

              {count > 0 && (
                <>
                  <fieldset>
                    <legend className="mb-2 font-bold">Je passe le prendre…</legend>
                    <div className="mb-3 flex gap-2">
                      {options.map((o, i) => (
                        <button key={o.label} type="button" aria-pressed={day === i} onClick={() => { setDay(i); setSlot(""); }} className={`min-h-11 flex-1 rounded-full border-2 border-bleu px-3 font-bold capitalize ${day === i ? "bg-bleu text-cream" : "hover:bg-butter"}`}>
                          {o.label}
                        </button>
                      ))}
                    </div>
                    <label className="sr-only" htmlFor="slot">Heure de retrait</label>
                    <select id="slot" required value={slot} onChange={(e) => setSlot(e.target.value)} className="min-h-12 w-full rounded-2xl border-2 border-bleu bg-white px-4 font-semibold">
                      <option value="">Choisir une heure</option>
                      {chosen?.slots.map((s) => (
                        <option key={s} value={s}>{fmtTime(s)}</option>
                      ))}
                    </select>
                  </fieldset>
                  <label className="flex flex-col gap-1 font-bold">
                    Votre prénom
                    <input required autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} className="min-h-12 rounded-2xl border-2 border-bleu bg-white px-4 font-normal" />
                  </label>
                  <button type="submit" className="min-h-14 rounded-full bg-tomate text-lg font-bold text-white transition-colors hover:bg-tomate-dark">
                    Mettre de côté · {euro.format(total)}
                  </button>
                  <p className="text-center text-xs text-bleu/80">Règlement en boutique, sans frais. Démonstration : rien n&apos;est envoyé.</p>
                </>
              )}
            </form>
          )}
        </div>
      </aside>

      {/* Rappel du sachet sur mobile */}
      {count > 0 && !done && (
        <button type="button" className="pop fixed inset-x-3 bottom-3 z-30 flex min-h-14 items-center justify-between rounded-full bg-bleu px-6 font-bold text-cream shadow-xl lg:hidden" onClick={() => document.querySelector('[aria-label="Votre sachet"]')?.scrollIntoView({ behavior: "smooth", block: "center" })}>
          <span>Mon sachet · {count}</span>
          <span className="tabular-nums">{euro.format(total)} →</span>
        </button>
      )}
    </div>
  );
}
