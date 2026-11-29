import type { ReactNode } from "react"
import type { Metadata } from "next"
import { Inter, Inter_Tight, Geist_Mono } from "next/font/google"

import "@workspace/ui/globals.css"
import "./dce.css"
import { Providers } from "@/components/providers"
import { SiteHeader } from "@/components/dce/SiteHeader"
import { SiteFooter } from "@/components/dce/SiteFooter"

const fontBody = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
})

const fontHeading = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-heading",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Development Center of Excellence — Belgian Ice Hockey",
  description: "The Royal Belgian Ice Hockey Federation's centre for youth development: one pathway from your club to the Talent Pool and the U18 and U20 national teams.",
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${fontBody.variable} ${fontHeading.variable} ${fontMono.variable} font-sans antialiased `}
      >
        <Providers>
          <SiteHeader />
          {children}
          <SiteFooter />
        </Providers>
      </body>
    </html>
  )
}
