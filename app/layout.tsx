import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Leadmanager - Gana dinero conectando oportunidades reales",
  description:
    "Ayuda a personas y empresas a cumplir sus objetivos y recibe comisiones cuando se concreten oportunidades.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/leadmanager-favicon_base.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/leadmanager-favicon_base.png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: "/leadmanager-favicon_base.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
