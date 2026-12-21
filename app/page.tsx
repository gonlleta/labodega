import Image from "next/image";
import Navbar from "@/components/Navbar";
import Logo from "@/components/Logo";
import Reveal from "@/components/Reveal";
import Galeria from "@/components/Galeria";
import MenuCompleto from "@/components/MenuCompleto";
import { WA_RESERVA, PEDIDOSYA, INSTAGRAM, FACEBOOK, MAPS_Q, wa } from "@/lib/data";

const WaIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden><path d="M20.5 3.5A11.8 11.8 0 0 0 1.9 17.8L0 24l6.4-1.7A11.8 11.8 0 0 0 12 23.8h0A11.8 11.8 0 0 0 20.5 3.5ZM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.800 1 1-3.700-.3-.4a9.800 9.800 0 1 1 8.500 4.700Zm5.400-7.300c-.3-.1-1.700-.9-2-1s-.5-.1-.7.100-.8 1-.9 1.100-.3.200-.6.100a8 8 0 0 1-4-3.500c-.3-.5.300-.5.900-1.600a.6.600 0 0 0 0-.5l-.9-2.200c-.2-.6-.5-.5-.7-.5h-.6a1.100 1.100 0 0 0-.8.400 3.300 3.300 0 0 0-1 2.500 5.800 5.800 0 0 0 1.200 3.100c.1.200 2.100 3.300 5.200 4.600 1.900.8 2.700.9 3.600.7a3.100 3.100 0 0 0 2-1.400 2.500 2.500 0 0 0 .2-1.400c-.1-.1-.3-.2-.6-.3Z" /></svg>
);

const REVIEWS = [
  { t: "Los platos son enormes y todo casero. Los ñoquis en pan de campo, una locura. Volvemos seguro.", n: "Camila R.", s: "Reseña de Google" },
  { t: "Ambiente súper cálido, con velas y mesas amplias. Fui con mi perro y nos recibieron de maravilla.", n: "Martín G.", s: "Reseña de Google" },
  { t: "Atención excelente, buenos vinos y las milanesas con cintas cremosas son para compartir (o no).", n: "Lucía F.", s: "Reseña de Google" },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* HERO */}
        <section id="inicio" className="relative flex min-h-[100svh] items-end overflow-hidden md:items-center">
          <Image src="/img/hero.jpg" alt="Mesa de La Bodega a la luz de las velas con copa de vino tinto" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/70 to-carbon/30 md:bg-gradient-to-r md:from-carbon md:via-carbon/70 md:to-carbon/10" />
          <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-32 md:px-8 md:pb-0">
            <Reveal>
              <p className="inline-block rounded-full border border-cobre/40 bg-carbon/50 px-4 py-2 text-xs tracking-wide text-crema/90 backdrop-blur">
                Martes a Sábados · 19:00 a 00:00 hs · Pet Friendly 🐾
              </p>
              <h1 className="mt-6 max-w-3xl font-serif text-[clamp(3rem,9vw,6.5rem)] font-medium leading-[.95] tracking-tight">
                Comer rico <span className="italic text-cobre">hace bien.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-crema/80">
                Cocina casera abundante, vinos seleccionados y noches distintas en el corazón de Campana.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={WA_RESERVA} target="_blank" rel="noopener" className="btn btn-primary"><WaIcon /> Reservar por WhatsApp</a>
                <a href="#carta" className="btn btn-outline">Ver la carta</a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* MENU COMPLETO */}
        <section id="carta" className="bg-carbon px-5 py-24 md:px-8 md:py-32">
          <div className="mx-auto max-w-7xl">
            <Reveal className="text-center">
              <p className="eyebrow">La Carta</p>
              <h2 className="h2 mt-4">Nuestra <span className="font-script text-cobre text-[1.15em]">carta</span></h2>
              <p className="mx-auto mt-5 max-w-xl text-crema/65">Precios en pesos argentinos. Pueden variar sin previo aviso.</p>
            </Reveal>
            <MenuCompleto />
            <div className="mt-12 flex justify-center">
              <a href={PEDIDOSYA} target="_blank" rel="noopener" className="btn btn-outline">Pedí por PedidosYa</a>
            </div>
          </div>
        </section>

        {/* GALERIA */}
        <section id="galeria" className="grain bg-grafito px-5 py-24 md:px-8 md:py-32">
          <div className="mx-auto max-w-7xl">
            <Reveal className="text-center">
              <p className="eyebrow">Galería</p>
              <h2 className="h2 mt-4">Cocina <span className="font-script text-cobre text-[1.15em]">casera</span>, bien servida</h2>
              <p className="mx-auto mt-5 max-w-xl text-crema/65">Porciones generosas, bien emplatadas y hechas como en casa.</p>
            </Reveal>
            <Galeria />
            <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={WA_RESERVA} target="_blank" rel="noopener" className="btn btn-primary w-full sm:w-auto">Reservar mesa</a>
              <a href={INSTAGRAM} target="_blank" rel="noopener" className="btn btn-outline w-full sm:w-auto">Más fotos en Instagram</a>
            </div>
          </div>
        </section>

        {/* EXPERIENCIAS */}
        <section id="experiencias" className="grain bg-carbon px-5 py-24 md:px-8 md:py-32">
          <div className="mx-auto max-w-7xl">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">Experiencias</p>
              <h2 className="h2 mt-4">Noches en <span className="font-script text-cobre text-[1.15em]">La Bodega</span></h2>
              <p className="mt-5 text-crema/65">Cada tanto, la casona se viste distinto. Mirá lo que se viene.</p>
            </Reveal>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {[
                { img: "/img/tarot.jpg", k: "Noche temática", t: "Tragos & Tarot", d: "Coctelería de autor, buena comida y lecturas de tarot en un ambiente íntimo, a la luz de las velas. Una noche para soltarse y dejarse sorprender.", msg: "¡Hola! Quiero consultar por la próxima noche de Tragos & Tarot." },
                { img: "/img/noquis-pan-campo.jpg", k: "Cada 29", t: "29 de Ñoquis", d: "La tradición de cada 29, con ñoquis caseros y salsas especiales, incluida la versión gratinada en pan de campo. Reservá con tiempo: vuela.", msg: "¡Hola! Quiero reservar para el 29 de Ñoquis." },
              ].map((e, i) => (
                <Reveal key={e.t} delay={i * 120}>
                  <article className="group relative isolate flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-3xl">
                    <Image src={e.img} alt={e.t} fill sizes="(min-width:1024px) 50vw, 100vw" className="-z-10 object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-carbon via-carbon/70 to-carbon/10" />
                    <div className="p-7 md:p-10">
                      <p className="eyebrow">{e.k}</p>
                      <h3 className="mt-3 font-serif text-4xl font-medium md:text-5xl">{e.t}</h3>
                      <p className="mt-4 max-w-md leading-relaxed text-crema/75">{e.d}</p>
                      <a href={wa(e.msg)} target="_blank" rel="noopener" className="btn btn-primary mt-6">Consultar fechas</a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-crema/60">
              También podés ver las próximas fechas en <a className="text-cobre underline underline-offset-4" href={INSTAGRAM} target="_blank" rel="noopener">Instagram @labodega_lacasona</a>.
            </p>
          </div>
        </section>

        {/* NOSOTROS */}
        <section id="nosotros" className="bg-crema px-5 py-24 text-carbon md:px-8 md:py-32">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
                <Image src="/img/salon.jpg" alt="Salón de La Bodega con mesas amplias, velas y un perro descansando" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              </div>
            </Reveal>
            <Reveal delay={100}>
              <p className="eyebrow !text-vino">El lugar</p>
              <h2 className="h2 mt-4">Una casona para quedarse <span className="font-script text-vino text-[1.15em]">un rato largo</span></h2>
              <p className="mt-6 text-lg leading-relaxed text-carbon/75">
                Mesas amplias, un salón interior climatizado y un espacio al aire libre. Luz de velas, atención cálida y la sensación de estar en casa. Y si venís con tu mascota, también: <strong>las mascotas son bienvenidas</strong>. 🐾
              </p>
              <ul className="mt-6 grid grid-cols-2 gap-3 text-sm font-medium">
                {["Mesas amplias", "Salón climatizado", "Patio al aire libre", "Pet Friendly"].map((x) => (
                  <li key={x} className="rounded-xl bg-carbon/5 px-4 py-3">✦ {x}</li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="mx-auto mt-20 max-w-7xl">
            <Reveal className="flex flex-col items-center text-center">
              <p className="font-serif text-6xl font-semibold text-vino">4,3 <span className="text-cobre">★</span></p>
              <p className="mt-1 text-sm tracking-wide text-carbon/65">calificación en Google</p>
            </Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {REVIEWS.map((r, i) => (
                <Reveal key={r.n} delay={i * 100}>
                  <figure className="h-full rounded-2xl bg-white/70 p-7 ring-1 ring-carbon/5">
                    <div className="text-cobre" aria-label="Valoración positiva">★★★★★</div>
                    <blockquote className="mt-3 font-serif text-xl leading-snug">“{r.t}”</blockquote>
                    <figcaption className="mt-4 text-sm text-carbon/60">{r.n} · {r.s}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* UBICACION */}
        <section id="ubicacion" className="bg-carbon px-5 py-24 md:px-8 md:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
            <Reveal>
              <p className="eyebrow">Ubicación y contacto</p>
              <h2 className="h2 mt-4">Te esperamos en <span className="font-script text-cobre text-[1.15em]">Campana</span></h2>
              <dl className="mt-10 space-y-6">
                <div><dt className="eyebrow !text-crema/50">Dirección</dt><dd className="mt-1 text-lg">9 de Julio 957, Campana, Provincia de Buenos Aires</dd></div>
                <div><dt className="eyebrow !text-crema/50">Horarios</dt><dd className="mt-1 text-lg">Martes a Sábados · 19:00 a 00:00 hs<br /><span className="text-sm text-crema/55">Lunes y Domingos cerrado</span></dd></div>
                <div><dt className="eyebrow !text-crema/50">Teléfono / WhatsApp</dt><dd className="mt-1 text-lg"><a href="tel:+5491133121111" className="hover:text-cobre">+54 11 3312-1111</a></dd></div>
              </dl>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={WA_RESERVA} target="_blank" rel="noopener" className="btn btn-primary"><WaIcon /> Reservar por WhatsApp</a>
                <a href={PEDIDOSYA} target="_blank" rel="noopener" className="btn btn-outline">Delivery en PedidosYa</a>
              </div>
              <div className="mt-8 flex gap-6 text-sm">
                <a href={INSTAGRAM} target="_blank" rel="noopener" className="text-cobre underline underline-offset-4">Instagram @labodega_lacasona</a>
                <a href={FACEBOOK} target="_blank" rel="noopener" className="text-cobre underline underline-offset-4">Facebook</a>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="h-[22rem] overflow-hidden rounded-3xl ring-1 ring-white/10 lg:h-full lg:min-h-[28rem]">
                <iframe title="Mapa de La Bodega de la casona" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(MAPS_Q)}&output=embed`}
                  className="h-full w-full border-0 [filter:invert(92%)_hue-rotate(180deg)_contrast(.9)_saturate(.6)]" />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-grafito px-5 py-14 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
          <div><Logo /><p className="mt-3 text-sm text-crema/60">Comer rico hace bien.</p></div>
          <div className="text-sm text-crema/70"><p>9 de Julio 957, Campana, Buenos Aires</p><p className="mt-1">Mar a Sáb · 19:00 a 00:00 hs</p></div>
          <div className="flex gap-6 text-sm"><a className="hover:text-cobre" href={INSTAGRAM} target="_blank" rel="noopener">Instagram</a><a className="hover:text-cobre" href={FACEBOOK} target="_blank" rel="noopener">Facebook</a><a className="hover:text-cobre" href={PEDIDOSYA} target="_blank" rel="noopener">PedidosYa</a></div>
        </div>
        <p className="mx-auto mt-10 max-w-7xl text-xs text-crema/40">© {new Date().getFullYear()} LA BODEGA de la casona. Todos los derechos reservados.</p>
      </footer>

      <a href={WA_RESERVA} target="_blank" rel="noopener" aria-label="Reservar por WhatsApp"
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/40 transition hover:scale-110">
        <WaIcon />
      </a>
    </>
  );
}
