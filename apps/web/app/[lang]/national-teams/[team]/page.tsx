import type { JSX } from "react"
import { DATE_LOCALE, DEFAULT_LOCALE, isLocale } from "@/lib/i18n"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { filterCalendarEntries, type CalendarEntry } from "@/lib/calendar"
import { getCalendarEntries } from "@/lib/sanityClient"
import { getPageExtras, type PageExtras } from "@/lib/cms/extras"
import { getCopy, type Copy, type CopyPage } from "@/lib/copy"
import { nextEventFrom, type NextEvent } from "@/components/dce/shared/nextEvent"
import { TeamU18Men } from "@/components/dce/nationalteams/TeamU18Men"
import { TeamU18Women } from "@/components/dce/nationalteams/TeamU18Women"
import { TeamU20Men } from "@/components/dce/nationalteams/TeamU20Men"

const COPY_PAGE: Record<string, CopyPage> = { u18m: "teamU18Men", u18w: "teamU18Women", u20: "teamU20Men" }

export const revalidate = 300

type Props = { entries: CalendarEntry[]; next: NextEvent | null; c: Copy; x?: PageExtras }

const TEAMS: Record<string, { title: string; description: string; Page: (p: Props) => JSX.Element }> = {
  u18m: { title: "U18 Men", description: "The first national team: training camps and the IIHF U18 World Championship.", Page: TeamU18Men },
  u18w: { title: "U18 Women", description: "The national team for girls: training camps and the IIHF U18 Women's World Championship.", Page: TeamU18Women },
  u20: { title: "U20 Men", description: "The last youth step: the IIHF U20 World Championship, the bridge to senior hockey.", Page: TeamU20Men },
}

interface TeamPageProps {
  params: Promise<{ team: string; lang: string }>
}

export function generateStaticParams() {
  return Object.keys(TEAMS).map((team) => ({ team }))
}

export async function generateMetadata({ params }: TeamPageProps): Promise<Metadata> {
  const { team } = await params
  const config = TEAMS[team.toLowerCase()]
  if (!config) notFound()
  return { title: `${config.title} — Development Center of Excellence`, description: config.description }
}

export default async function NationalTeamPage({ params }: TeamPageProps): Promise<JSX.Element> {
  const { team, lang: l } = await params
  const lang = isLocale(l) ? l : DEFAULT_LOCALE
  const slug = team.toLowerCase()
  const config = TEAMS[slug]
  if (!config) notFound()
  const entries = filterCalendarEntries(await getCalendarEntries(lang), slug)
  const { Page } = config
  const c = await getCopy(COPY_PAGE[slug] ?? "site", lang)
  return <Page entries={entries} next={nextEventFrom(entries, DATE_LOCALE[lang])} c={c} x={await getPageExtras(COPY_PAGE[slug] ?? "site", lang)} />
}
