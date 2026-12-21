"use client";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { WA_RESERVA } from "@/lib/data";

const LINKS = [["La Carta", "#carta"], ["Galería", "#galeria"], ["Experiencias", "#experiencias"], ["Nosotros", "#nosotros"], ["Ubicación", "#ubicacion"]];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? "bg-carbon/90 backdrop-blur-md border-b border-white/5" : ""}`}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8" aria-label="Principal">
        <a href="#inicio" aria-label="Inicio"><Logo /></a>
        <ul className="hidden items-center gap-9 md:flex">
          {LINKS.map(([l, h]) => (
            <li key={h}><a href={h} className="text-sm tracking-wide text-crema/80 transition hover:text-cobre">{l}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href={WA_RESERVA} target="_blank" rel="noopener" className="btn btn-primary !min-h-11 !px-5 !text-sm">Reservar mesa</a>
          <button className="grid h-11 w-11 place-items-center md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menú">
            <span className="relative block h-3.5 w-6">
              <span className={`absolute left-0 h-px w-6 bg-crema transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-3.5 h-px w-6 bg-crema transition ${open ? "top-1.5 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-white/5 px-5 pb-6 md:hidden">
          {LINKS.map(([l, h]) => (
            <li key={h}><a href={h} onClick={() => setOpen(false)} className="block border-b border-white/5 py-4 font-serif text-2xl">{l}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}
