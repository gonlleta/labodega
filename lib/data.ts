export const WA_BASE = "https://wa.me/5491133121111";
export const wa = (msg: string) => `${WA_BASE}?text=${encodeURIComponent(msg)}`;
export const WA_RESERVA = wa("¡Hola La Bodega! Quiero reservar una mesa. Somos __ personas el día __ a las __ hs.");
export const PEDIDOSYA = "https://www.pedidosya.com.ar/restaurantes/campana";
export const INSTAGRAM = "https://www.instagram.com/labodega_lacasona/";
export const FACEBOOK = "https://www.facebook.com/search/top?q=La%20Bodega%20de%20la%20casona";
export const MAPS_Q = "9 de Julio 957, Campana, Buenos Aires, Argentina";

export type Foto = { src: string; alt: string; w: number; h: number };
export const FOTOS: Foto[] = [
  { src: "/img/noquis-pan-campo.jpg", alt: "Ñoquis en pan de campo", w: 1844, h: 1844 },
  { src: "/img/noquis-calabaza.jpg", alt: "Malfattis con crema de pimienta", w: 1844, h: 1384 },
  { src: "/img/degustacion-milanesas.jpg", alt: "Degustación de milanesas", w: 1808, h: 1844 },
  { src: "/img/noquis-rellenos.jpg", alt: "Ñoquis rellenos con crema de morrón", w: 1844, h: 1456 },
  { src: "/img/milanesa-noquis.jpg", alt: "Milanesa con ñoquis cremosos", w: 1844, h: 1844 },
  { src: "/img/pasta-verde.jpg", alt: "Pastas de colores, sugerencia de la noche", w: 1844, h: 1844 },
  { src: "/img/picadita.jpg", alt: "Picadita de los martes", w: 1844, h: 1844 },
  { src: "/img/vinos.jpg", alt: "Cava y coctelería de autor", w: 1152, h: 864 },
];
