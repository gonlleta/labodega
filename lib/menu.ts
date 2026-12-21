export type Item = { n: string; d?: string; p?: string };
export type Group = { title?: string; items: Item[]; note?: string };
export type Section = { id: string; label: string; groups: Group[]; note?: string };

export const MENU: Section[] = [
  { id: "entradas", label: "Entradas", groups: [{ items: [
    { n: "Dos empanadas", d: "de carne cortada a cuchillo", p: "7.600" },
    { n: "Provoleta", d: "con tomates, verdes y pesto", p: "15.000" },
    { n: "Focaccia", d: "con dos dips de la casa", p: "7.000" },
    { n: "Picadita", d: "nuestra selección de fiambres con sorrentinos y papas fritas", p: "18.000" },
  ] }] },
  { id: "principales", label: "Principales", note: "Las carnes incluyen guarnición: papas fritas, fideos o puré. Consultá por opciones sin TACC.", groups: [
    { items: [
      { n: "Osobuco al malbec", p: "26.600" },
      { n: "Pollo al verdeo", p: "21.200" },
      { n: "Matambre a la pizza", p: "25.000" },
      { n: "Milanesa clásica", p: "20.000" },
      { n: "Napolitana", p: "23.800" },
      { n: "La Bodega", d: "milanesa de ternera con provoleta, morrón asados, albahaca y huevo frito", p: "25.500" },
      { n: "Ensalada César", p: "15.000" },
    ] },
    { title: "Focaccias", items: [
      { n: "Focaccia La Bodega", d: "sándwich de milanesa con provoleta, morrones asados y huevo frito", p: "23.000" },
      { n: "Focaccia Veggie", d: "sándwich de berenjenas asadas, lechuga morada, tomates y mayo de la casa", p: "16.000" },
    ] },
  ] },
  { id: "pastas", label: "Pastas & Salsas", groups: [
    { title: "Pastas", note: "Incluye salsa en los raviolones: fileto, blanca o mixta.", items: [
      { n: "Ñoquis", p: "12.000" },
      { n: "Sorrentinos de jamón & queso", p: "16.000" },
      { n: "Raviolones de osobuco braseado", p: "22.200" },
    ] },
    { title: "Salsas", items: [
      { n: "Boloñesa", p: "7.500" },
      { n: "Leñadora", d: "crema de verdeo, panceta y champiñones", p: "9.300" },
      { n: "Pesto rosse", p: "7.300" },
    ] },
  ] },
  { id: "postres", label: "Postres & Bebidas", note: "Servicio de mesa \$1.500", groups: [
    { title: "Postres", items: [
      { n: "Flan", d: "casero con crema y dulce de leche", p: "7.500" },
      { n: "Helado", p: "6.000" },
      { n: "Panqueques", d: "con dulce de leche y caramelo", p: "6.000" },
    ] },
    { title: "Bebidas", items: [
      { n: "Limonada de la casa", p: "6.000" },
      { n: "Agua con o sin gas 500 ml", p: "3.500" },
      { n: "Gaseosa / agua saborizada línea Coca-Cola 500 ml", p: "4.000" },
    ] },
  ] },
  { id: "tragos", label: "Tragos", groups: [
    { title: "Tragos de autor · \$8.000 c/u", items: [
      { n: "Verde Lima", d: "Gin, jugo de limón, gaseosa de lima y decorado con menta, lima y rayadura" },
      { n: "Sol de tarde", d: "Aperol, gaseosa de naranja y granadina" },
      { n: "Amor en la playa", d: "Vodka, jugo de naranja, gaseosa de lima, gaseosa de naranja y granadina" },
    ] },
    { title: "Tragos clásicos", items: [
      { n: "Fernet", p: "8.000" },
      { n: "Gancia", p: "7.000" },
      { n: "Vermut", p: "9.500" },
      { n: "Aperol", p: "9.200" },
      { n: "Campari", p: "9.200" },
      { n: "Caipiroska / Caipiriña", p: "10.000" },
      { n: "Gin & Tonic", p: "8.800" },
    ] },
  ] },
  { id: "vinos", label: "Vinos", note: "Consultá por vinos fuera de carta.", groups: [{ items: [
    { n: "Copa de vino Malbec", p: "5.500" },
    { n: "Trumpeter", p: "26.000" },
    { n: "Perro Callejero", p: "5.500" },
    { n: "Cordero con piel de lobo", p: "19.000" },
    { n: "Dada", p: "17.000" },
    { n: "Hormiga Negra", p: "12.000" },
    { n: "Santa Julia", p: "17.000" },
    { n: "Cosecha Tardía", p: "15.000" },
  ] }] },
];
