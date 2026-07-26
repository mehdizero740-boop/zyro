import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Loader } from "@/components/layout/Loader";
import { Providers } from "./providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://zyro-brest.fr";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ZYRO — Location de scooters électriques à Brest",
    template: "%s | ZYRO",
  },
  description:
    "Ride Different. Location de scooters électriques premium à Brest. Réserve en ligne, récupère en agence au Port de Commerce.",
  keywords: [
    "location scooter électrique Brest",
    "scooter électrique Brest",
    "location scooter Brest",
    "ZYRO",
  ],
  authors: [{ name: "ZYRO" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "ZYRO",
    title: "ZYRO — Ride Different.",
    description:
      "Location de scooters électriques premium à Brest. Réserve en ligne, récupère en agence.",
    images: [{ url: "/images/hero-scooter-brest.png", width: 1536, height: 1536 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZYRO — Ride Different.",
    description: "Location de scooters électriques premium à Brest.",
    images: ["/images/hero-scooter-brest.png"],
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/images/zyro-logo.jpeg",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-zyro-black font-sans text-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "ZYRO",
              description:
                "Location de scooters électriques premium à Brest.",
              image: `${siteUrl}/images/hero-scooter-brest.png`,
              address: {
                "@type": "PostalAddress",
                streetAddress: "Port de Commerce",
                addressLocality: "Brest",
                postalCode: "29200",
                addressCountry: "FR",
              },
              priceRange: "49€ - 699€",
            }),
          }}
        />
        <Providers>
          <Loader />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
