import type React from "react"
import type { Metadata } from "next"
import { Bebas_Neue } from 'next/font/google'
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const magmawave = Bebas_Neue({
  subsets: ["latin"],
  variable: "--font-magmawave",
  weight: ["400"],
})

export const metadata: Metadata = {
  title: "FTC Adriano – Functional Training Center",
  description: "Nel quartiere Adriano nasce FTC, la prima boutique che modella il tuo corpo in modo libero. Functional Training Center con teaching trainer qualificati.",
  keywords: ["FTC Adriano", "Functional Training", "Cross Training", "Milano", "Quartiere Adriano", "Palestra", "Allenamento funzionale", "Corpo libero"],
  authors: [{ name: "FTC Adriano" }],
  creator: "FTC Adriano",
  publisher: "FTC Adriano",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://ftcadriano.it"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "FTC Adriano – Functional Training Center",
    description: "La prima boutique che modella il tuo corpo in modo libero nel quartiere Adriano di Milano",
    url: "https://ftcadriano.it",
    siteName: "FTC Adriano",
    locale: "it_IT",
    type: "website",
    images: [
      {
        url: "/cropped-favicon-ftc-270x270.png",
        width: 270,
        height: 270,
        alt: "FTC Adriano Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FTC Adriano – Functional Training Center",
    description: "La prima boutique che modella il tuo corpo in modo libero",
    images: ["/cropped-favicon-ftc-270x270.png"],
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
    google: "",
  },
    generator: 'v0.app'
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
        <Analytics />
      </body>
    </html>
  )
}
