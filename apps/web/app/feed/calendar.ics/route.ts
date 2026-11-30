import { getCalendarEntries } from "@/lib/sanityClient"
import { slugsFor } from "@/components/dce/calendar/programmes"

export const revalidate = 900

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\n/g, "\\n")
const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")
const day = (d: Date) => d.toISOString().slice(0, 10).replace(/-/g, "")

/** Subscribable iCalendar feed. ?programme=tp|nt|gk and ?group=u15 narrow it down. */
export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url)
  const slugs = slugsFor(url.searchParams.get("programme"), url.searchParams.get("group"))
  const entries = (await getCalendarEntries())
    .filter((e) => e.status !== "cancelled")
    .filter((e) => !slugs || e.categories.some((c) => slugs.includes(c.slug)))

  const now = stamp(new Date())
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//RBIHF//Development Center of Excellence//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:Development Center of Excellence",
    "X-WR-TIMEZONE:Europe/Brussels",
  ]
  for (const e of entries) {
    const start = new Date(e.eventDate)
    const end = e.endDate ? new Date(e.endDate) : null
    const allDay = start.getUTCHours() === 0 && start.getUTCMinutes() === 0
    lines.push("BEGIN:VEVENT", `UID:${e._id}@development.rbihf.be`, `DTSTAMP:${now}`)
    if (allDay) {
      const last = end ?? start
      const next = new Date(Date.UTC(last.getUTCFullYear(), last.getUTCMonth(), last.getUTCDate() + 1))
      lines.push(`DTSTART;VALUE=DATE:${day(start)}`, `DTEND;VALUE=DATE:${day(next)}`)
    } else {
      lines.push(`DTSTART:${stamp(start)}`, `DTEND:${stamp(end ?? new Date(start.getTime() + 2 * 3600000))}`)
    }
    lines.push(`SUMMARY:${esc(e.title)}`)
    if (e.venue) lines.push(`LOCATION:${esc(e.venue)}`)
    const cats = e.categories.map((c) => c.title).join(", ")
    if (cats) lines.push(`DESCRIPTION:${esc(cats)}`)
    if (e.status === "provisional") lines.push("STATUS:TENTATIVE")
    lines.push("END:VEVENT")
  }
  lines.push("END:VCALENDAR")
  return new Response(lines.join("\r\n"), {
    headers: { "Content-Type": "text/calendar; charset=utf-8", "Cache-Control": "public, max-age=900" },
  })
}
