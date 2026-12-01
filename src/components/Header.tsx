"use client";

import { useEffect, useState } from "react";
import { bakery } from "@/lib/data";
import { Stamp } from "./Logo";

const links = [
  { href: "#fournees", label: "Fournées" },
  { href: "#vitrine", label: "La vitrine" },
  { href: "#gateaux", label: "Gâteaux" },
  { href: "#fournil", label: "Le fournil" },
  { href: "#infos", label: "Infos" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [alert, setAlert] = useState(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40">
      {alert && (
        <div className="relative bg-tomate px-12 py-2 text-center text-sm font-semibold text-white">
          <a href="#gateaux" className="underline-offset-4 hover:underline">
            Nouveau : la galette des rois se précommande dès maintenant <span aria-hidden="true">→</span>
          </a>
          <button type="button" onClick={() => setAlert(false)} aria-label="Masquer l'annonce" className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full hover:bg-white/15">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
      )}

      <div className="px-3 pt-3 md:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border-2 border-bleu bg-cream/95 py-1.5 pr-1.5 pl-2 shadow-[0_6px_0_var(--color-bleu)] backdrop-blur">
          <a href="#top" className="flex items-center gap-2" aria-label={`${bakery.name}, retour en haut de page`}>
            <Stamp text="DEPUIS 1998 · AU LEVAIN · " className="h-12 w-12 rounded-full bg-butter text-bleu" />
            <span className="chunky text-xl md:text-2xl">Les Mies Dorées</span>
          </a>

          <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="rounded-full px-4 py-2.5 font-semibold transition-colors hover:bg-butter">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <a href="#vitrine" className="hidden min-h-11 items-center rounded-full bg-bleu px-5 font-bold text-cream transition-colors hover:bg-tomate sm:inline-flex">
              Réserver mon pain
            </a>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-butter lg:hidden"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav id="menu-mobile" aria-label="Navigation mobile" className="pop mx-auto mt-3 max-w-6xl rounded-[2rem] bg-bleu p-4 text-cream lg:hidden">
            <ul className="flex flex-col">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="chunky flex items-center justify-between rounded-2xl px-4 py-3 text-4xl hover:bg-white/10">
                    {l.label}
                    <span aria-hidden="true" className="text-butter">→</span>
                  </a>
                </li>
              ))}
            </ul>
            <a href={bakery.phoneHref} className="mt-3 block rounded-full bg-butter px-5 py-4 text-center font-bold text-bleu">
              Appeler · {bakery.phone}
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
