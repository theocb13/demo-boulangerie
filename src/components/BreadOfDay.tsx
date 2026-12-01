"use client";

import { breadOfDay } from "@/lib/data";
import { useParisNow } from "@/lib/time";

const short = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];

// Le calendrier du « pain du jour », aujourd'hui mis en avant.
export default function BreadOfDay() {
  const now = useParisNow();
  const today = now?.dow;
  const week = [2, 3, 4, 5, 6, 0, 1].map((d) => breadOfDay.find((b) => b.dow === d)!);
  return (
    <ol className="no-bar -mx-5 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 pt-8 pb-3 md:mx-0 md:grid md:grid-cols-7 md:overflow-visible md:px-0">
      {week.map((b) => {
        const isToday = b.dow === today;
        const rest = b.dow === 1;
        return (
          <li
            key={b.dow}
            className={`relative flex w-40 shrink-0 snap-start flex-col gap-2 rounded-[1.5rem] p-4 md:w-auto ${
              isToday ? "sticker bg-tomate text-white shadow-[0_6px_0_var(--color-bleu)] ring-2 ring-bleu" : rest ? "bg-bleu/5 text-bleu/60" : "bg-white ring-2 ring-bleu/15"
            }`}
            style={isToday ? ({ "--r": "-3deg" } as React.CSSProperties) : undefined}
            aria-current={isToday ? "date" : undefined}
          >
            {isToday && <span className="hand absolute -top-6 left-3 text-2xl text-tomate">aujourd&apos;hui !</span>}
            <span className="chunky text-3xl">{short[b.dow]}</span>
            <span className="leading-tight font-bold">{b.name}</span>
            <span className={`text-sm ${isToday ? "text-white/85" : "text-bleu/80"}`}>{b.text}</span>
          </li>
        );
      })}
    </ol>
  );
}
