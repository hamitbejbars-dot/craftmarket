"use client";

import { useState } from "react";

const links = [
  { href: "#categories", label: "Categories" },
  { href: "#catalogue", label: "Catalogue" },
  { href: "#maker", label: "Maker" },
  { href: "#benefits", label: "Benefits" },
  { href: "#contacts", label: "Contacts" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#top" className="font-display text-xl font-bold no-underline hover:no-underline">
          Craft<span className="text-accent">Market</span>
        </a>

        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex gap-6 text-sm font-medium">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="rounded px-1 py-1 transition-colors hover:text-accent">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="rounded-lg border border-line px-3 py-2 text-sm font-medium md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile navigation" className="border-t border-line bg-bg md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-4 py-2">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block rounded py-3 text-base font-medium hover:text-accent">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
