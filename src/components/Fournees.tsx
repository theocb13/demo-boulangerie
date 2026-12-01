"use client";

import { bakes, openingHours } from "@/lib/data";
import { useParisNow } from "@/lib/time";

const START = 6 * 60;
const END = 19 * 60 + 30;
const pct = (m: number) => `${(((Math.min(Math.max(m, START), END) - START) / (END - START)) * 100).toFixed(2)}%`;
const hhmm = (m: number) => `${Math.floor(m / 60)} h ${m % 60 ? String(m % 60).padStart(2, "0") : ""}`.trim();

function wait(min: number) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  return `${h} h ${String(min % 60).padStart(2, "0")}`;
}

// Hook « en direct » : la prochaine fournée, et la frise des sorties de four de la journée.
export function NextBake({ compact = false }: { compact?: boolean }) {
  const now = useParisNow();
  if (!now) return <p className={compact ? "font-semibold" : "chunky text-3xl"}>Les fournées du jour…</p>;
  const open = !!openingHours.find((o) => o.dow === now.dow)?.hours;
  const next = open ? bakes.find((b) => b.at > now.minutes) : undefined;
  const last = open ? [...bakes].reverse().find((b) => b.at <= now.minutes) : undefined;

  if (compact) {
    return (
      <p className="flex items-center gap-2 font-semibold">
        <span aria-hidden="true" className="relative flex h-3 w-3">
          <span className="absolute inset-0 animate-ping rounded-full bg-tomate opacity-60" />
          <span className="relative h-3 w-3 rounded-full bg-tomate" />
        </span>
        {next ? (
          <span>
            Prochaine fournée dans <strong>{wait(next.at - now.minutes)}</strong> : {next.what.toLowerCase()}
          </span>
        ) : last && now.minutes - last.at < 120 ? (
          <span>Tout juste sorti : {last.what.toLowerCase()}</span>
        ) : (
          <span>Le four se repose. Première fournée {open ? "demain" : "au prochain jour d'ouverture"} à 6 h 30</span>
        )}
      </p>
    );
  }
  return null;
}

export default function Fournees() {
  const now = useParisNow();
  const open = now ? !!openingHours.find((o) => o.dow === now.dow)?.hours : true;
  const nowMin = now?.minutes ?? 0;
  const nextIdx = now && open ? bakes.findIndex((b) => b.at > nowMin) : -1;

  return (
    <div>
      {/* Frise horaire (ordinateur) */}
      <div className="relative mb-10 hidden h-16 md:block" aria-hidden="true">
        <div className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 rounded-full bg-bleu/10" />
        {now && open && nowMin > START && (
          <div className="absolute top-1/2 left-0 h-3 -translate-y-1/2 rounded-full bg-butter" style={{ width: pct(nowMin) }} />
        )}
        {bakes.map((b, i) => (
          <span key={b.at} className={`absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-cream ${now && open && b.at <= nowMin ? "bg-bleu" : i === nextIdx ? "bg-tomate" : "bg-bleu/25"}`} style={{ left: pct(b.at) }} />
        ))}
        {now && open && nowMin > START && nowMin < END && (
          <span className="absolute -top-2 -translate-x-1/2 rounded-full bg-bleu px-2.5 py-1 text-xs font-bold whitespace-nowrap text-cream" style={{ left: pct(nowMin) }}>
            Maintenant
          </span>
        )}
        <span className="absolute -bottom-3 left-0 text-xs font-semibold">6 h</span>
        <span className="absolute right-0 -bottom-3 text-xs font-semibold">19 h 30</span>
      </div>

      <ol className="no-bar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pt-2 pb-3 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
        {bakes.map((b, i) => {
          const out = now && open && b.at <= nowMin;
          const isNext = i === nextIdx;
          return (
            <li
              key={b.at}
              className={`sticker flex w-56 shrink-0 snap-start flex-col gap-3 rounded-[1.75rem] border-2 border-bleu p-5 md:w-auto ${isNext ? "bg-tomate text-white" : out ? "bg-cream" : "bg-white"}`}
              style={{ "--r": `${[-2, 1.5, -1, 2, -1.5][i]}deg` } as React.CSSProperties}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="chunky text-4xl">{hhmm(b.at)}</span>
                <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${isNext ? "bg-white text-tomate" : out ? "bg-bleu text-cream" : "bg-butter"}`}>
                  {!now ? "Aujourd'hui" : !open ? "Fermé" : out ? "Sorti" : isNext ? `Dans ${wait(b.at - nowMin)}` : "À venir"}
                </span>
              </span>
              <span className="text-lg leading-tight font-bold">{b.what}</span>
              <span className={`text-sm ${isNext ? "text-white/85" : "text-bleu/70"}`}>{b.detail}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
