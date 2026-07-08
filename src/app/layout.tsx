import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";
import WhatsAppFloat from "@/components/ui/whatsapp-float";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Patio de la Cañada | Parrilla tradicional en Córdoba",
    template: "%s | Patio de la Cañada",
  },
  description:
    "Más de 20 años compartiendo la mejor carne argentina, el mejor vino y momentos inolvidables. Parrilla tradicional en Córdoba Capital.",
  keywords: [
    "parrilla en Córdoba",
    "parrilla argentina Córdoba",
    "restaurante de carnes Córdoba",
    "bife de chorizo Córdoba",
    "cabrito en Córdoba",
    "restaurante Patio de la Cañada",
    "mejor parrilla Córdoba",
  ],
  openGraph: {
    title: "Patio de la Cañada | Parrilla tradicional en Córdoba",
    description:
      "Más de 20 años compartiendo la mejor carne argentina, el mejor vino y momentos inolvidables.",
    type: "website",
    locale: "es_AR",
    siteName: "Patio de la Cañada",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "Patio de la Cañada",
              description:
                "Parrilla tradicional argentina en Córdoba Capital. Más de 20 años de experiencia.",
              servesCuisine: "Argentine",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Av. Figueroa Alcorta 360",
                addressLocality: "Córdoba",
                addressRegion: "Córdoba",
                addressCountry: "AR",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: -31.4201,
                longitude: -64.1888,
              },
              telephone: "+54-351-427-0628",
              openingHours: [
                "Tu-Su 12:30-15:30",
                "Mo-Su 20:30-23:30",
              ],
              image: "/images/og-image.jpg",
              priceRange: "$$$",
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
