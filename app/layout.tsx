import type React from "react"
import type { Metadata } from "next"
import { Bebas_Neue } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const magmawave = Bebas_Neue({
  subsets: ["latin"],
  variable: "--font-magmawave",
  weight: ["400"],
})

export const metadata: Metadata = {
  title: "FTC Adriano - Functional Training Center",
  description: "La prima boutique che modella il tuo corpo in modo libero",
  generator: "v0.app",
  icons: {
    icon: [
      { url: "/cropped-favicon-ftc-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/cropped-favicon-ftc-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/cropped-favicon-ftc-180x180.png", sizes: "180x180", type: "image/png" }],
  },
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
