import type { ReactNode } from "react"
import type { Metadata } from "next"
import { Inter, Inter_Tight } from "next/font/google"
import "@workspace/ui/globals.css"
import { Providers } from "@/components/providers"

const fontBody = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans" })
const fontHeading = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-heading" })

export const metadata: Metadata = {
  title: "Coach portal — Development Center of Excellence",
  robots: { index: false, follow: false },
}

/** Root layout for the coach portal. Its routes answer 404 while
 *  NEXT_PUBLIC_COACH_PORTAL_ENABLED is not "true" (see middleware). */
export default function CoachLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${fontBody.variable} ${fontHeading.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
