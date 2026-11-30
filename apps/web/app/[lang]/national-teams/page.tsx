import type { JSX } from "react"
import { getPageExtras } from "@/lib/cms/extras"
import { getCopy } from "@/lib/copy"
import { DATE_LOCALE, DEFAULT_LOCALE, isLocale } from "@/lib/i18n"
import { nextEventFrom } from "@/components/dce/shared/nextEvent"
import type { Metadata } from "next"
import { scopeCalendarEntries } from "@/lib/calendar"
import { getCalendarEntries } from "@/lib/sanityClient"
import { NationalTeamsHub } from "@/components/dce/nationalteams/NationalTeamsHub"

export const revalidate = 60

export const metadata: Metadata = {
  title: "National Teams — Development Center of Excellence",
  description: "The U18 Men, U18 Women and U20 Men national teams: how players are called up, the calendar and what parents need to know.",
}

export default async function NationalTeamsPage({ params }: { params: Promise<{ lang: string }> }): Promise<JSX.Element> {
  const { lang: l } = await params
  const lang = isLocale(l) ? l : DEFAULT_LOCALE
  const c = await getCopy("nationalTeams", lang)
  const entries = scopeCalendarEntries(await getCalendarEntries(lang), "national-teams")
  return <NationalTeamsHub entries={entries} next={nextEventFrom(entries, DATE_LOCALE[lang])} c={c} x={await getPageExtras("nationalTeams", lang)} />
}
