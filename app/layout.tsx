import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Lora } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const playfairDisplay = Playfair_Display({ subsets: ["latin"], variable: "--font-display" })
const lora = Lora({ subsets: ["latin"], variable: "--font-body" })

export const metadata: Metadata = {
  title: "A24 - Luxury Perfume Collection",
  description: "Discover exquisite fragrances crafted with premium ingredients",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

import { CartProvider } from "@/components/cart-provider"
import { WishlistProvider } from "@/components/wishlist-provider"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${playfairDisplay.variable} ${lora.variable} font-body antialiased`}>
        <WishlistProvider>
          <CartProvider>
            {children}
            <Analytics />
          </CartProvider>
        </WishlistProvider>
      </body>
    </html>
  )
}
