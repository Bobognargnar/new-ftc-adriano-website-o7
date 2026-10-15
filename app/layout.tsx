import type React from "react"
import type { Metadata } from "next"
import { Bebas_Neue } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { StructuredData } from "@/components/structured-data"
import { site } from "@/lib/site"
import "./globals.css"

const magmawave = Bebas_Neue({
  subsets: ["latin"],
  variable: "--font-magmawave",
  weight: ["400"],
})

const title = "Palestra Quartiere Adriano Milano | FTC Adriano"
const description =
  "Palestra boutique nel Quartiere Adriano a Milano: valutazione iniziale, programmazione individuale e allenamento assistito, massimo 12 persone. Test di Ingresso 35 €."

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s | FTC Adriano",
  },
  description,
  keywords: [
    "palestra Quartiere Adriano",
    "palestra Milano Adriano",
    "functional training Milano",
    "personal training Milano",
    "allenamento personalizzato Milano",
    "palestra boutique Milano",
    "FTC Adriano",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(site.url),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: site.url,
    siteName: site.name,
    locale: "it_IT",
    type: "website",
    images: [
      {
        url: site.logoFull.src,
        width: site.logoFull.width,
        height: site.logoFull.height,
        alt: "Logo FTC Adriano Milano",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [site.logoFull.src],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/cropped-favicon-ftc-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/cropped-favicon-ftc-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/cropped-favicon-ftc-180x180.png", sizes: "180x180", type: "image/png" }],
  },
  verification: {
    // TODO: incollare qui il codice di verifica di Google Search Console.
    google: "",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="it">
      <body className={`font-sans ${magmawave.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <StructuredData />
        <Analytics />
      </body>
    </html>
  )
}
