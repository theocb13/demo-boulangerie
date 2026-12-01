"use client";

import { useMemo, useState } from "react";
import { cakes, openingHours, partOptions } from "@/lib/data";
import { fmtTime, toMin } from "@/lib/format";
import { useParisNow } from "@/lib/time";

const euro = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });
const longFmt = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });

function addDays(iso: string, n: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
const dowOf = (iso: string) => new Date(`${iso}T00:00:00Z`).getUTCDay();

// Créneaux de retrait toutes les 30 min, jusqu'à 30 min avant la fermeture.
function pickupSlots(iso: string) {
  const h = openingHours.find((o) => o.dow === dowOf(iso))?.hours;
  if (!h) return [];
  const out: string[] = [];
  for (let m = Math.max(toMin(h[0]), 8 * 60); m <= toMin(h[1]) - 30; m += 30) {
    out.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  }
  return out;
}

const inputCls = "w-full min-h-12 rounded-2xl border-2 border-bleu bg-cream px-4 py-3 text-base font-normal";

export default function CakeOrder() {
  const now = useParisNow();
  const [cakeId, setCakeId] = useState(cakes[0].id);
  const [parts, setParts] = useState(6);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState(false);

  const cake = cakes.find((c) => c.id === cakeId)!;
  const total = cake.pricePerPart * parts;
  const minDate = now ? addDays(now.isoDate, 2) : undefined; // 48 h de délai
  const maxDate = now ? addDays(now.isoDate, 60) : undefined;
  const closedDay = !!date && !openingHours.find((o) => o.dow === dowOf(date))?.hours;
  const slots = useMemo(() => (date ? pickupSlots(date) : []), [date]);

  if (done) {
    return (
      <div role="status" className="flex flex-col items-center gap-5 rounded-[2rem] border-2 border-bleu bg-white p-8 text-center shadow-[0_8px_0_var(--color-bleu)] md:p-12">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-butter text-bleu">
          <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
        </span>
        <h3 className="chunky text-4xl md:text-5xl">Merci {name.split(" ")[0]}, c&apos;est commandé !</h3>
        <p className="max-w-lg text-lg leading-relaxed text-bleu/70">
          {cake.name} pour {parts} personnes, à retirer le <strong className="text-bleu">{longFmt.format(new Date(`${date}T00:00:00Z`))}</strong> à{" "}
          <strong className="text-bleu">{fmtTime(time)}</strong>. Total : <strong className="text-bleu">{euro.format(total)}</strong>, réglé au retrait.
        </p>
        <p className="rounded-xl bg-cream px-4 py-3 text-sm text-bleu/70">Démonstration : aucune commande n&apos;a été envoyée.</p>
        <button
          type="button"
          onClick={() => {
            setDone(false);
            setDate("");
            setTime("");
            setMessage("");
          }}
          className="min-h-12 rounded-full border-2 border-bleu px-6 py-3 font-bold hover:bg-butter"
        >
          Passer une autre commande
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (closedDay || !time) return;
        setDone(true);
      }}
      className="grid gap-8 rounded-[2rem] border-2 border-bleu bg-white p-5 shadow-[0_8px_0_var(--color-bleu)] md:grid-cols-[1fr_340px] md:p-10"
    >
      <div className="flex flex-col gap-8">
        <fieldset>
          <legend className="mb-4 chunky text-3xl">1. Choisissez votre gâteau</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {cakes.map((c) => (
              <label
                key={c.id}
                className={`flex cursor-pointer flex-col gap-1 rounded-2xl border-2 p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-tomate ${
                  cakeId === c.id ? "border-bleu bg-butter" : "border-bleu/15 hover:border-bleu"
                }`}
              >
                <input type="radio" name="cake" value={c.id} checked={cakeId === c.id} onChange={() => setCakeId(c.id)} className="sr-only" />
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-bold">{c.name}</span>
                  <span className="text-sm whitespace-nowrap text-bleu/70">{euro.format(c.pricePerPart)} / part</span>
                </span>
                <span className="text-sm leading-snug text-bleu/70">{c.desc}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-4 chunky text-3xl">2. Pour combien de personnes ?</legend>
          <div className="flex flex-wrap gap-2">
            {partOptions.map((p) => (
              <label
                key={p}
                className={`flex min-h-12 min-w-14 cursor-pointer items-center justify-center rounded-full border-2 px-4 font-bold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-tomate ${
                  parts === p ? "border-bleu bg-bleu text-cream" : "border-bleu/20 hover:border-bleu"
                }`}
              >
                <input type="radio" name="parts" value={p} checked={parts === p} onChange={() => setParts(p)} className="sr-only" />
                {p}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="mb-4 chunky text-3xl">3. Retrait en boutique</legend>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Date (48 h minimum)
            <input
              type="date"
              required
              min={minDate}
              max={maxDate}
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setTime("");
              }}
              aria-describedby="date-help"
              className={inputCls}
            />
            <span id="date-help" className={`text-xs font-normal ${closedDay ? "text-red-700" : "text-bleu/70"}`}>
              {closedDay ? "La boutique est fermée ce jour-là, choisissez une autre date." : "Fermé le lundi."}
            </span>
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Heure
            <select required value={time} onChange={(e) => setTime(e.target.value)} disabled={!date || closedDay} className={`${inputCls} disabled:opacity-50`}>
              <option value="">{date ? "Choisir un créneau" : "Choisissez d'abord une date"}</option>
              {slots.map((s) => (
                <option key={s} value={s}>
                  {fmtTime(s)}
                </option>
              ))}
            </select>
          </label>
        </fieldset>

        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="mb-4 chunky text-3xl">4. Vos coordonnées</legend>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Prénom et nom
            <input required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Téléphone
            <input
              required
              type="tel"
              autoComplete="tel"
              pattern="[0-9\s+.\-]{10,}"
              title="Un numéro de téléphone valide, par exemple 06 12 34 56 78"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputCls}
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold sm:col-span-2">
            Message sur le gâteau <span className="font-normal text-bleu/70">(facultatif, 30 caractères max.)</span>
            <input maxLength={30} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Joyeux anniversaire Léa" className={inputCls} />
          </label>
        </fieldset>
      </div>

      <aside aria-label="Récapitulatif de la commande" className="flex h-fit flex-col gap-4 scallop-b rounded-t-[1.5rem] bg-butter p-6 pb-10 md:sticky md:top-28">
        <p className="hand text-3xl text-tomate">Votre commande</p>
        <dl className="flex flex-col gap-3 text-[15px]">
          <div className="flex justify-between gap-4"><dt className="text-bleu/70">Gâteau</dt><dd className="text-right font-semibold">{cake.name}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-bleu/70">Parts</dt><dd className="font-semibold">{parts}</dd></div>
          <div className="flex justify-between gap-4">
            <dt className="text-bleu/70">Retrait</dt>
            <dd className="text-right font-semibold first-letter:uppercase">
              {date && !closedDay ? longFmt.format(new Date(`${date}T00:00:00Z`)) : "—"}
              {time && ` · ${fmtTime(time)}`}
            </dd>
          </div>
          {message && (
            <div className="flex justify-between gap-4"><dt className="text-bleu/70">Message</dt><dd className="text-right font-semibold">« {message} »</dd></div>
          )}
          <div className="flex items-baseline justify-between gap-4 border-t border-bleu/20 pt-3">
            <dt className="font-bold">Total</dt>
            <dd className="chunky text-4xl" aria-live="polite">{euro.format(total)}</dd>
          </div>
        </dl>
        <p className="text-xs leading-relaxed text-bleu/70">Règlement en boutique au retrait. Vos coordonnées servent uniquement à préparer votre commande.</p>
        <button type="submit" className="min-h-12 rounded-full bg-tomate px-6 py-3 font-bold text-white transition-colors hover:bg-tomate-dark">
          Valider ma commande
        </button>
      </aside>
    </form>
  );
}
