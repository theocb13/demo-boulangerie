"use client";

import { useEffect, useState } from "react";
import { bakery } from "@/lib/data";

const links = [
  { href: "#carte", label: "La carte" },
  { href: "#fournil", label: "Le fournil" },
  { href: "#commander", label: "Gâteaux" },
  { href: "#infos", label: "Horaires & accès" },
];

function Wheat({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22V8" />
      <path d="M12 8c0-2.5 1.5-4.5 0-6-1.5 1.5 0 3.5 0 6Z" />
      <path d="M12 12c-2.5 0-4.5-1.5-4.5-4 2.5 0 4.5 1.5 4.5 4Zm0 0c2.5 0 4.5-1.5 4.5-4-2.5 0-4.5 1.5-4.5 4Z" />
      <path d="M12 16.5c-2.5 0-4.5-1.5-4.5-4 2.5 0 4.5 1.5 4.5 4Zm0 0c2.5 0 4.5-1.5 4.5-4-2.5 0-4.5 1.5-4.5 4Z" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? "bg-flour/95 shadow-[0_1px_0_rgb(43_29_20/0.1)] backdrop-blur" : "bg-flour"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 md:px-8">
        <a href="#top" className="flex items-center gap-2.5" aria-label={`${bakery.name}, retour en haut de page`}>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-crust text-honey">
            <Wheat className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.45rem] md:text-[1.65rem]">{bakery.name}</span>
            <span className="mt-1 text-[10.5px] font-bold tracking-[0.22em] text-muted uppercase">Depuis {bakery.founded}</span>
          </span>
        </a>

        <nav aria-label="Navigation principale" className="hidden items-center gap-7 text-[15px] font-semibold lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="rounded-full px-1 py-1 transition-colors hover:text-rust">
              {l.label}
            </a>
          ))}
          <a href="#commander" className="rounded-full bg-crust px-5 py-3 text-flour transition-colors hover:bg-rust">
            Commander un gâteau
          </a>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-crust/15 lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h10" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Navigation mobile" className="paper h-[calc(100dvh-4.25rem)] overflow-y-auto bg-flour px-5 pt-4 pb-10 lg:hidden">
          <ul className="flex flex-col">
            {links.map((l, i) => (
              <li key={l.href} className="rise border-b border-crust/10" style={{ animationDelay: `${i * 50}ms` }}>
                <a href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-5 font-display text-[2rem]">
                  {l.label}
                  <span aria-hidden="true" className="text-xl text-rust">→</span>
                </a>
              </li>
            ))}
          </ul>
          <a href="#commander" onClick={() => setOpen(false)} className="mt-8 block rounded-full bg-rust px-5 py-4 text-center text-lg font-bold text-white">
            Commander un gâteau
          </a>
          <div className="mt-8 flex flex-col gap-1 text-muted">
            <a href={bakery.phoneHref} className="text-lg font-bold text-crust">{bakery.phone}</a>
            <span>{bakery.address}</span>
          </div>
        </nav>
      )}
    </header>
  );
}
