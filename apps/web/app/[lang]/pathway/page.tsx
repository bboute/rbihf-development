import type { JSX } from "react"
import { getPageExtras } from "@/lib/cms/extras"
import { getCopy } from "@/lib/copy"
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n"
import type { Metadata } from "next"
import { PathwayPage } from "@/components/dce/pathway/PathwayPage"

export const metadata: Metadata = {
  title: "The pathway — Development Center of Excellence",
  description: "From your club to the national team, step by step. Find out where a player stands this season.",
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }): Promise<JSX.Element> {
  const { lang: l } = await params
  const lang = isLocale(l) ? l : DEFAULT_LOCALE
  return <PathwayPage c={await getCopy("pathway", lang)} x={await getPageExtras("pathway", lang)} />
}
