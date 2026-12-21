"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { FOTOS } from "@/lib/data";

export default function Galeria() {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o! + 1) % FOTOS.length);
      if (e.key === "ArrowLeft") setOpen((o) => (o! - 1 + FOTOS.length) % FOTOS.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open]);
  const f = open !== null ? FOTOS[open] : null;
  return (
    <>
      <div className="mt-12 columns-2 gap-3 md:columns-3 md:gap-5 [&>*]:mb-3 md:[&>*]:mb-5">
        {FOTOS.map((p, i) => (
          <button key={p.src} onClick={() => setOpen(i)} aria-label={`Ver foto: ${p.alt}`}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl bg-grafito">
            <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(min-width:768px) 33vw, 50vw"
              className="h-auto w-full transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-carbon/90 to-transparent p-3 pt-10 text-left text-xs font-medium opacity-100 md:p-4 md:text-sm md:opacity-0 md:transition md:group-hover:opacity-100">{p.alt}</span>
          </button>
        ))}
      </div>
      {f && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[60] grid place-items-center bg-carbon/95 p-4" onClick={() => setOpen(null)}>
          <Image src={f.src} alt={f.alt} width={f.w} height={f.h} sizes="100vw" className="max-h-[85svh] w-auto rounded-xl object-contain" onClick={(e) => e.stopPropagation()} />
          <p className="absolute bottom-6 px-6 text-center text-sm text-crema/80">{f.alt}</p>
          <button onClick={() => setOpen(null)} aria-label="Cerrar" className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-2xl">×</button>
          <button onClick={(e) => { e.stopPropagation(); setOpen((open! - 1 + FOTOS.length) % FOTOS.length); }} aria-label="Anterior" className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-2xl">‹</button>
          <button onClick={(e) => { e.stopPropagation(); setOpen((open! + 1) % FOTOS.length); }} aria-label="Siguiente" className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-2xl">›</button>
        </div>
      )}
    </>
  );
}
