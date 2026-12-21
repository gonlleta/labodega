import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Pinyon_Script } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });

export const metadata: Metadata = {
  title: "LA BODEGA de la casona · Restaurante y bodega en Campana",
  description: "Comer rico hace bien. Cocina casera abundante, cava de vinos, coctelería de autor y noches temáticas en Campana. Pet Friendly. Martes a sábados 19 a 00 hs.",
  openGraph: { title: "LA BODEGA de la casona", description: "Comer rico hace bien. Reservá tu mesa en Campana.", type: "website", locale: "es_AR", images: ["/img/hero.jpg"] },
};
export const viewport: Viewport = { themeColor: "#111111" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${serif.variable} ${sans.variable} ${script.variable}`}>
      <body>{children}</body>
    </html>
  );
}
