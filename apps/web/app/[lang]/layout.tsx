import type { ReactNode } from "react"
import type { Metadata } from "next"
import { Inter, Inter_Tight, Geist_Mono } from "next/font/google"

import "@workspace/ui/globals.css"
import "../dce.css"
import { Providers } from "@/components/providers"
import { SiteHeader } from "@/components/dce/SiteHeader"
import { SiteFooter } from "@/components/dce/SiteFooter"
import { notFound } from "next/navigation"
import { isLocale, LOCALES } from "@/lib/i18n"
import { getCopy } from "@/lib/copy"
import { UiProvider } from "@/components/dce/UiProvider"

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
  alternates: { languages: { nl: "/nl", fr: "/fr", en: "/en" } },
  title: "Development Center of Excellence — Belgian Ice Hockey",
  description: "The Royal Belgian Ice Hockey Federation's centre for youth development: one pathway from your club to the Talent Pool and the U18 and U20 national teams.",
}

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }))
}


export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  return (
    <html lang={lang} suppressHydrationWarning>
      <body
        className={`${fontBody.variable} ${fontHeading.variable} ${fontMono.variable} font-sans antialiased `}
      >
        <Providers>
          <UiProvider ui={await getCopy("ui", lang)} lang={lang}>
            <SiteHeader />
            {children}
            <SiteFooter c={await getCopy("site", lang)} />
          </UiProvider>
        </Providers>
      </body>
    </html>
  )
}
