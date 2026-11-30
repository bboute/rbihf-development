import type { CalendarEntry } from "@/lib/calendar"

export interface NextEvent {
  date: string
  line: string
  venue?: string
}

const TZ = "Europe/Brussels"

/** The first upcoming entry, formatted for the "Next … event" card. */
export function nextEventFrom(entries: CalendarEntry[], loc = "en-BE", now = Date.now()): NextEvent | null {
  const next = entries
    .filter((e) => e.status !== "cancelled" && new Date(e.endDate ?? e.eventDate).getTime() >= now)
    .sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime())[0]
  if (!next) return null
  const start = new Date(next.eventDate)
  const date = start.toLocaleDateString(loc, { weekday: "long", day: "numeric", month: "long", timeZone: TZ })
  const time = start.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: TZ })
  let when = ""
  if (time !== "00:00") {
    when = next.endDate
      ? ` · ${time} – ${new Date(next.endDate).toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: TZ })}`
      : ` · ${time}`
  }
  return { date, line: `${next.title}${when}`, venue: next.venue || undefined }
}
