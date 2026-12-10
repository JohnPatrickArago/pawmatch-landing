"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "#pets", label: "Browse pets" },
  { href: "#process", label: "How adoption works" },
  { href: "#shelters", label: "For shelters" },
];

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display text-xl font-bold tracking-[-0.01em] ${dark ? "text-foreground" : "text-white"}`}>
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden>
        <circle cx="16" cy="16" r="16" fill="var(--accent)" />
        <g fill="var(--foreground)">
          <ellipse cx="16" cy="20" rx="5.2" ry="4.4" />
          <ellipse cx="9.6" cy="13.6" rx="2.2" ry="2.8" />
          <ellipse cx="13.6" cy="9.8" rx="2.2" ry="2.8" />
          <ellipse cx="18.4" cy="9.8" rx="2.2" ry="2.8" />
          <ellipse cx="22.4" cy="13.6" rx="2.2" ry="2.8" />
        </g>
      </svg>
      PawMatch
    </span>
  );
}

export function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dark = solid || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-[background-color,box-shadow] duration-500 ${
        dark ? "bg-background/95 shadow-[0_1px_0_var(--line)] backdrop-blur" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-6" aria-label="Main">
        <a href="#top" onClick={() => setOpen(false)} aria-label="PawMatch home">
          <Logo dark={dark} />
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`relative text-sm font-medium transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                  dark ? "text-foreground/80 hover:text-foreground" : "text-white/90 hover:text-white"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#pets"
          className="hidden rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-foreground transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-amber-400 md:inline-flex"
        >
          Find a pet
        </a>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className={`-mr-2 flex h-11 w-11 items-center justify-center md:hidden ${dark ? "text-foreground" : "text-white"}`}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {open && (
        <div className="settle border-t border-line bg-background px-5 pb-6 md:hidden">
          <ul>
            {LINKS.map((l) => (
              <li key={l.href} className="border-b border-line">
                <a href={l.href} onClick={() => setOpen(false)} className="block py-4 font-display text-xl font-semibold">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#pets"
            onClick={() => setOpen(false)}
            className="mt-6 flex justify-center rounded-full bg-accent py-3 font-semibold text-foreground"
          >
            Find a pet
          </a>
        </div>
      )}
    </header>
  );
}
