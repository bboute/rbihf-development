import type { JSX } from "react"
import { getPageExtras } from "@/lib/cms/extras"
import { getCopy } from "@/lib/copy"
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n"
import type { Metadata } from "next"
import { getCalendarEntries } from "@/lib/sanityClient"
import { GoaliePage } from "@/components/dce/goalies/GoaliePage"

export const revalidate = 300

export const metadata: Metadata = {
  title: "Goalie Development — Development Center of Excellence",
  description: "Extra training for every young goalie: monthly goalie practices and the Summer Goalie Camp.",
}

const GOALIE_SLUGS = ["goalies", "goalie", "goalie-development"]

export default async function GoaliesPage({ params }: { params: Promise<{ lang: string }> }): Promise<JSX.Element> {
  const { lang: l } = await params
  const lang = isLocale(l) ? l : DEFAULT_LOCALE
  const c = await getCopy("goalies", lang)
  const entries = (await getCalendarEntries(lang)).filter((e) => e.categories.some((c) => GOALIE_SLUGS.includes(c.slug)))
  return <GoaliePage entries={entries} c={c} x={await getPageExtras("goalies", lang)} />
}
