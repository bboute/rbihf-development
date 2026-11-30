import type { CalendarEntry } from "@/lib/calendar"

export interface NextEvent {
  date: string
  /** Title plus clock times when it is a single day. */
  line: string
  title: string
  /** " · 09:00 – 12:00" for single-day events, otherwise "". */
  when: string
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
  const end = next.endDate ? new Date(next.endDate) : null
  const dayOf = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: TZ })
  let date: string
  let when = ""
  if (end && dayOf(end) !== dayOf(start)) {
    // Several days: "18 – 23 December" (or "29 March – 5 April"), no clock times.
    const sameMonth = start.toLocaleDateString("en-CA", { month: "numeric", timeZone: TZ }) === end.toLocaleDateString("en-CA", { month: "numeric", timeZone: TZ })
    const from = start.toLocaleDateString(loc, sameMonth ? { day: "numeric", timeZone: TZ } : { day: "numeric", month: "long", timeZone: TZ })
    date = `${from} – ${end.toLocaleDateString(loc, { day: "numeric", month: "long", timeZone: TZ })}`
  } else {
    date = start.toLocaleDateString(loc, { weekday: "long", day: "numeric", month: "long", timeZone: TZ })
    const time = start.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: TZ })
    if (time !== "00:00") {
      when = end
        ? ` · ${time} – ${end.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: TZ })}`
        : ` · ${time}`
    }
  }
  return { date, line: `${next.title}${when}`, title: next.title, when, venue: next.venue || undefined }
}
