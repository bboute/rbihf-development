import type { JSX } from "react"
import type { Metadata } from "next"
import { getCalendarEntries } from "@/lib/sanityClient"
import { GoaliePage } from "@/components/dce/goalies/GoaliePage"

export const revalidate = 300

export const metadata: Metadata = {
  title: "Goalie Development — Development Center of Excellence",
  description: "Extra training for every young goalie: monthly goalie practices and the Summer Goalie Camp.",
}

const GOALIE_SLUGS = ["goalies", "goalie", "goalie-development"]

export default async function GoaliesPage(): Promise<JSX.Element> {
  const entries = (await getCalendarEntries()).filter((e) => e.categories.some((c) => GOALIE_SLUGS.includes(c.slug)))
  return <GoaliePage entries={entries} />
}
