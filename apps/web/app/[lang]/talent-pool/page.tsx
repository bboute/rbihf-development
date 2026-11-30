import type { JSX } from "react"
import type { Metadata } from "next"
import { scopeCalendarEntries } from "@/lib/calendar"
import { getCalendarEntries } from "@/lib/sanityClient"
import { TalentPoolHub } from "@/components/dce/talentpool/TalentPoolHub"

export const revalidate = 300

export const metadata: Metadata = {
  title: "Talent Pool — Development Center of Excellence",
  description: "The first step beyond the club: how the Talent Pool works, how players get in, and what parents need to know.",
}

export default async function TalentPoolPage(): Promise<JSX.Element> {
  const entries = scopeCalendarEntries(await getCalendarEntries(), "talent-pool")
  return <TalentPoolHub entries={entries} />
}
