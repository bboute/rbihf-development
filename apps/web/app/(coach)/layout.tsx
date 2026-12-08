import type { ReactNode } from "react"
import type { Metadata } from "next"
import { FONT_CLASS, FontLinks } from "@/lib/fonts"
import "@workspace/ui/globals.css"
import "../fonts.css"
import { Providers } from "@/components/providers"


export const metadata: Metadata = {
  title: "Coach portal — Development Center of Excellence",
  robots: { index: false, follow: false },
}

/** Root layout for the coach portal. Its routes answer 404 while
 *  NEXT_PUBLIC_COACH_PORTAL_ENABLED is not "true" (see middleware). */
export default function CoachLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <FontLinks />
      </head>
      <body className={`${FONT_CLASS} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
