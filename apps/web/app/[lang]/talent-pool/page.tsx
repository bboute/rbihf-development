import type { JSX } from "react"
import { getPageExtras } from "@/lib/cms/extras"
import { getCopy } from "@/lib/copy"
import { DATE_LOCALE, DEFAULT_LOCALE, isLocale } from "@/lib/i18n"
import { nextEventFrom } from "@/components/dce/shared/nextEvent"
import type { Metadata } from "next"
import { scopeCalendarEntries } from "@/lib/calendar"
import { getCalendarEntries } from "@/lib/sanityClient"
import { TalentPoolHub } from "@/components/dce/talentpool/TalentPoolHub"

export const revalidate = 60

export const metadata: Metadata = {
  title: "Talent Pool — Development Center of Excellence",
  description: "The first step beyond the club: how the Talent Pool works, how players get in, and what parents need to know.",
}

export default async function TalentPoolPage({ params }: { params: Promise<{ lang: string }> }): Promise<JSX.Element> {
  const { lang: l } = await params
  const lang = isLocale(l) ? l : DEFAULT_LOCALE
  const c = await getCopy("talentPool", lang)
  const entries = scopeCalendarEntries(await getCalendarEntries(lang), "talent-pool")
  return <TalentPoolHub entries={entries} next={nextEventFrom(entries, DATE_LOCALE[lang])} c={c} x={await getPageExtras("talentPool", lang)} />
}
