import type { JSX } from "react"
import { getCopy } from "@/lib/copy"
import { DATE_LOCALE, DEFAULT_LOCALE, isLocale } from "@/lib/i18n"
import { HomeHero, type NextUp } from "@/components/dce/home/HomeHero"
import { ProgramsPanel } from "@/components/dce/home/ProgramsPanel"
import { PathwaySteps } from "@/components/dce/home/PathwaySteps"
import { Philosophy } from "@/components/dce/home/Philosophy"
import { HomeCalendar } from "@/components/dce/home/HomeCalendar"
import { HomeNews, type HomePost } from "@/components/dce/home/HomeNews"
import { getAllPosts, getCalendarEntries, getHomePage } from "@/lib/sanityClient"
import type { CalendarEntry } from "@/lib/calendar"

export const revalidate = 300

function nextUpFrom(entries: CalendarEntry[], loc: string): NextUp | null {
  const now = Date.now()
  const next = entries
    .filter((e) => e.status !== "cancelled" && new Date(e.eventDate).getTime() >= now)
    .sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime())[0]
  if (!next) return null
  const d = new Date(next.eventDate)
  const day = d.toLocaleDateString(loc, { weekday: "short", day: "numeric", month: "short", timeZone: "Europe/Brussels" })
  const time = d.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Europe/Brussels" })
  return { title: next.title, when: time === "00:00" ? day : `${day} · ${time}`, venue: next.venue || undefined }
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }): Promise<JSX.Element> {
  const { lang: l } = await params
  const lang = isLocale(l) ? l : DEFAULT_LOCALE
  const [posts, entries, homePage, c, ui] = await Promise.all([
    getAllPosts(lang) as Promise<HomePost[]>,
    getCalendarEntries(lang),
    getHomePage(),
    getCopy("home", lang),
    getCopy("ui", lang),
  ])

  return (
    <main data-pagefind-body className="dce-page" style={{ background: "#FFFFFF" }}>
      <HomeHero videoUrl={homePage?.heroVideoUrl} nextUp={nextUpFrom(entries, DATE_LOCALE[lang])} c={c} />
      <ProgramsPanel c={c} />
      <PathwaySteps c={c} />
      <Philosophy c={c} />
      <HomeCalendar entries={entries} />
      <HomeNews posts={posts} ui={ui} loc={DATE_LOCALE[lang]} />
    </main>
  )
}
