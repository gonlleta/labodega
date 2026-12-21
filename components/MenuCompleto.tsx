"use client";
import { useState } from "react";
import { MENU } from "@/lib/menu";

export default function MenuCompleto() {
  const [id, setId] = useState(MENU[0].id);
  const sec = MENU.find((s) => s.id === id)!;
  return (
    <div className="mt-10">
      <div role="tablist" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:justify-center md:px-0 [scrollbar-width:none]">
        {MENU.map((s) => (
          <button key={s.id} role="tab" aria-selected={id === s.id} onClick={() => setId(s.id)}
            className={`min-h-11 shrink-0 rounded-full border px-5 text-sm font-medium transition ${id === s.id ? "border-cobre bg-cobre text-carbon" : "border-white/15 text-crema/75 hover:border-cobre/60"}`}>
            {s.label}
          </button>
        ))}
      </div>
      <div className="mx-auto mt-10 max-w-3xl space-y-12">
        {sec.groups.map((g, i) => (
          <div key={i}>
            {g.title && <h3 className="mb-6 font-serif text-3xl text-cobre">{g.title}</h3>}
            <ul className="space-y-6">
              {g.items.map((it) => (
                <li key={it.n}>
                  <div className="flex items-baseline gap-3">
                    <span className="text-sm font-semibold uppercase tracking-[.12em]">{it.n}</span>
                    {it.p && <><span className="flex-1 translate-y-[-3px] border-b border-dotted border-crema/25" aria-hidden /><span className="font-serif text-xl text-cobre">$ {it.p}</span></>}
                  </div>
                  {it.d && <p className="mt-1 max-w-xl text-sm leading-relaxed text-crema/60">{it.d}</p>}
                </li>
              ))}
            </ul>
            {g.note && <p className="mt-5 text-sm italic text-crema/55">{g.note}</p>}
          </div>
        ))}
        {sec.note && <p className="rounded-xl bg-white/5 px-5 py-4 text-sm text-crema/70">{sec.note}</p>}
      </div>
    </div>
  );
}
