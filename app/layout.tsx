import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Cormorant_Garamond, Poppins } from "next/font/google"
import "./globals.css"

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" })
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-garamond",
})
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Inside Beauty Marrakech - Luxury Beauty Salon | Nail Art, Spa & Makeup",
  description:
    "Experience luxury beauty services at Inside Beauty Marrakech. Expert nail art, lash extensions, makeup, spa treatments, hairdressing, and aesthetic services.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${cormorant.variable} ${poppins.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
