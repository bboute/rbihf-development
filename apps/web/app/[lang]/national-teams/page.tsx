import type { JSX } from "react"
import type { Metadata } from "next"
import { scopeCalendarEntries } from "@/lib/calendar"
import { getCalendarEntries } from "@/lib/sanityClient"
import { NationalTeamsHub } from "@/components/dce/nationalteams/NationalTeamsHub"

export const revalidate = 300

export const metadata: Metadata = {
  title: "National Teams — Development Center of Excellence",
  description: "The U18 Men, U18 Women and U20 Men national teams: how players are called up, the calendar and what parents need to know.",
}

export default async function NationalTeamsPage(): Promise<JSX.Element> {
  const entries = scopeCalendarEntries(await getCalendarEntries(), "national-teams")
  return <NationalTeamsHub entries={entries} />
}
