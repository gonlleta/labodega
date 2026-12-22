"use client";
import { useEffect, useState } from "react";
import { wa } from "@/lib/data";

const HORAS = ["19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00", "22:30", "23:00", "23:30"];
const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const hoy = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };

const field = "w-full rounded-xl border border-white/15 bg-carbon px-4 min-h-12 text-base text-crema placeholder:text-crema/35 focus:border-cobre focus:outline-none";
const label = "mb-1.5 block text-xs font-semibold uppercase tracking-[.14em] text-crema/60";

export default function ReservaModal() {
  const [open, setOpen] = useState(false);
  const [err, setErr] = useState("");
  const [f, setF] = useState({ nombre: "", personas: "2", fecha: "", hora: "21:00", lugar: "Sin preferencia", mascota: false, notas: "" });
  const set = (k: string, v: string | boolean) => setF((s) => ({ ...s, [k]: v }));

  useEffect(() => {
    const sync = () => setOpen(window.location.hash === "#reservar");
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const close = () => { history.replaceState(null, "", window.location.pathname + window.location.search); setOpen(false); };
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const [y, m, d] = f.fecha.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    const dow = dt.getDay();
    if (dow === 0 || dow === 1) { setErr("Abrimos de martes a sábados. Elegí otro día, por favor."); return; }
    setErr("");
    const fecha = `${DIAS[dow]} ${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}`;
    const msg = [
      "¡Hola La Bodega! Quiero reservar una mesa 🍷",
      "",
      `👤 Nombre: ${f.nombre.trim()}`,
      `👥 Personas: ${f.personas}`,
      `📅 Día: ${fecha}`,
      `🕗 Hora: ${f.hora} hs`,
      `🪑 Lugar: ${f.lugar}`,
      `🐾 Mascota: ${f.mascota ? "Sí, vamos con mascota" : "No"}`,
      ...(f.notas.trim() ? [`📝 Comentarios: ${f.notas.trim()}`] : []),
      "",
      "¿Me confirman disponibilidad? ¡Gracias!",
    ].join("\n");
    window.open(wa(msg), "_blank", "noopener");
    close();
  };

  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="reserva-t" className="fixed inset-0 z-[70] flex items-end justify-center bg-carbon/80 backdrop-blur-sm sm:items-center sm:p-6" onClick={close}>
      <form onSubmit={submit} onClick={(e) => e.stopPropagation()}
        className="relative max-h-[94svh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-grafito p-6 ring-1 ring-white/10 sm:rounded-3xl sm:p-8">
        <button type="button" onClick={close} aria-label="Cerrar" className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full text-2xl text-crema/70 hover:bg-white/10">×</button>
        <p className="eyebrow">Reservar mesa</p>
        <h2 id="reserva-t" className="mt-2 font-serif text-3xl font-medium">Contanos <span className="font-script text-cobre text-[1.2em]">cuándo venís</span></h2>
        <p className="mt-2 text-sm text-crema/60">Completá los datos y te abrimos WhatsApp con el mensaje listo para enviar.</p>

        <div className="mt-6 space-y-4">
          <div><label className={label} htmlFor="r-nombre">Nombre</label>
            <input id="r-nombre" required autoComplete="name" className={field} placeholder="Tu nombre" value={f.nombre} onChange={(e) => set("nombre", e.target.value)} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className={label} htmlFor="r-pers">Personas</label>
              <select id="r-pers" className={field} value={f.personas} onChange={(e) => set("personas", e.target.value)}>
                {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n}</option>)}
                <option value="más de 12">Más de 12</option>
              </select></div>
            <div><label className={label} htmlFor="r-hora">Hora</label>
              <select id="r-hora" className={field} value={f.hora} onChange={(e) => set("hora", e.target.value)}>
                {HORAS.map((h) => <option key={h}>{h}</option>)}
              </select></div>
          </div>
          <div><label className={label} htmlFor="r-fecha">Día (mar a sáb)</label>
            <input id="r-fecha" type="date" required min={hoy()} className={field} value={f.fecha} onChange={(e) => { set("fecha", e.target.value); setErr(""); }} />
            {err && <p role="alert" className="mt-2 text-sm text-[#ff9a9a]">{err}</p>}</div>
          <div><label className={label} htmlFor="r-lugar">Lugar</label>
            <select id="r-lugar" className={field} value={f.lugar} onChange={(e) => set("lugar", e.target.value)}>
              <option>Sin preferencia</option><option>Salón interior</option><option>Al aire libre</option>
            </select></div>
          <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-white/15 px-4">
            <input type="checkbox" className="h-5 w-5 accent-[#C8A26A]" checked={f.mascota} onChange={(e) => set("mascota", e.target.checked)} />
            <span className="text-sm">Vamos con mascota 🐾</span>
          </label>
          <div><label className={label} htmlFor="r-notas">Comentarios (opcional)</label>
            <textarea id="r-notas" rows={3} className={`${field} py-3`} placeholder="Cumpleaños, sin TACC, silla de bebé…" value={f.notas} onChange={(e) => set("notas", e.target.value)} /></div>
        </div>
        <button type="submit" className="btn btn-primary mt-7 w-full">Enviar reserva por WhatsApp</button>
        <p className="mt-3 text-center text-xs text-crema/45">La reserva se confirma cuando te respondemos por WhatsApp.</p>
      </form>
    </div>
  );
}
