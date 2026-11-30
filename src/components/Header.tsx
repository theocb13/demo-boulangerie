"use client";

import { useState } from "react";
import { bakery } from "@/lib/data";

const links = [
  { href: "#produits", label: "Nos produits" },
  { href: "#savoir-faire", label: "Savoir-faire" },
  { href: "#infos", label: "Horaires & accès" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-crust/10 bg-flour/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <a href="#top" className="font-display text-2xl tracking-tight md:text-[26px]">
          {bakery.name}
        </a>

        <nav aria-label="Navigation principale" className="hidden items-center gap-8 text-[15px] font-semibold md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-rust">
              {l.label}
            </a>
          ))}
          <a href="#commander" className="rounded-full bg-crust px-5 py-3 text-flour transition-colors hover:bg-rust">
            Commander un gâteau
          </a>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-crust/15 md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Navigation mobile" className="border-t border-crust/10 px-5 pb-5 md:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-lg font-semibold">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#commander"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-full bg-crust px-5 py-3 text-center font-semibold text-flour"
          >
            Commander un gâteau
          </a>
        </nav>
      )}
    </header>
  );
}
