import type React from "react"
import type { Metadata, Viewport } from "next"
import { Nunito } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const nunito = Nunito({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
})

export const metadata: Metadata = {
  title: "My Camp Story | Tsonjin Cyber Boarding School",
  description:
    "Share your camp memories and experiences at Tsonjin Cyber Boarding School. Winter Camp & Next Gen programs.",
    generator: 'v0.app'
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2dd4bf",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="mn">
      <body className={`${nunito.className} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
