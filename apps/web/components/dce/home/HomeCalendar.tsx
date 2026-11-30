"use client"

import type { CSSProperties, JSX } from "react"
import Link from "@/components/dce/LocaleLink"
import { useMemo, useState } from "react"
import type { CalendarEntry } from "@/lib/calendar"

const HEAD = "var(--font-heading), 'Inter Tight', sans-serif"
const BRAND = "#C8102E"

type Filter = "all" | "tp" | "nt" | "gk"

const FILTERS: Array<{ id: Filter; label: string; slugs?: string[] }> = [
  { id: "all", label: "All" },
  { id: "tp", label: "Talent Pool", slugs: ["u14", "u15", "u16", "girls"] },
  { id: "nt", label: "National Teams", slugs: ["u18", "u18m", "u18w", "u20"] },
  { id: "gk", label: "Goalies", slugs: ["goalies", "goalie"] },
]

const tabStyle = (selected: boolean): CSSProperties => ({
  minHeight: 48,
  padding: 0,
  marginBottom: -1,
  background: "none",
  border: "none",
  borderBottom: `2px solid ${selected ? BRAND : "transparent"}`,
  fontFamily: HEAD,
  fontWeight: 600,
  fontSize: 18,
  letterSpacing: "-0.01em",
  cursor: "pointer",
  color: selected ? "#16181C" : "#8C919A",
})

function parts(iso: string) {
  const d = new Date(iso)
  return {
    day: d.toLocaleDateString("en-BE", { day: "2-digit", timeZone: "Europe/Brussels" }),
    mon: d.toLocaleDateString("en-BE", { month: "short", timeZone: "Europe/Brussels" }),
    dow: d.toLocaleDateString("en-BE", { weekday: "short", timeZone: "Europe/Brussels" }),
    time: d.toLocaleTimeString("en-BE", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Europe/Brussels" }),
  }
}

function detail(entry: CalendarEntry): string {
  if (entry.endDate) {
    const days = Math.round((new Date(entry.endDate).getTime() - new Date(entry.eventDate).getTime()) / 86400000) + 1
    if (days > 1) return `${days} days`
  }
  const { time } = parts(entry.eventDate)
  if (time !== "00:00") {
    if (entry.endDate) return `${time} – ${parts(entry.endDate).time}`
    return time
  }
  return entry.opponent ? `vs ${entry.opponent}` : ""
}

export function HomeCalendar({ entries }: { entries: CalendarEntry[] }): JSX.Element {
  const [filter, setFilter] = useState<Filter>("all")

  const upcoming = useMemo(() => {
    const now = Date.now()
    const slugs = FILTERS.find((f) => f.id === filter)?.slugs
    return entries
      .filter((e) => e.status !== "cancelled")
      .filter((e) => new Date(e.endDate ?? e.eventDate).getTime() >= now)
      .filter((e) => !slugs || e.categories.some((c) => slugs.includes(c.slug)))
      .sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime())
      .slice(0, 4)
  }, [entries, filter])

  return (
    <section style={{ background: "#F6F4F3", padding: "0 40px" }}>
      <div className="dce-reveal" style={{ maxWidth: 1280, margin: "0 auto", padding: "120px 36px", boxSizing: "border-box" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "16px 32px", marginBottom: 36 }}>
          <h2 className="dce-h2" style={{ margin: "0 auto 0 0", fontFamily: HEAD, fontWeight: 600, fontSize: 56, letterSpacing: "-0.035em", lineHeight: 1 }}>
            Calendar
          </h2>
          <Link href="/calendar#subscribe" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600, textDecoration: "none" }}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M8 2v8M4.5 6.5 8 10l3.5-3.5M2.5 13.5h11" fill="none" stroke="#16181C" strokeWidth="1.6" /></svg>
            Subscribe
          </Link>
        </div>

        <div role="tablist" aria-label="Calendar filter" style={{ display: "flex", flexWrap: "wrap", gap: 32, borderBottom: "1px solid #D8DADE" }}>
          {FILTERS.map((f) => (
            <button key={f.id} type="button" role="tab" aria-selected={filter === f.id} onClick={() => setFilter(f.id)} style={tabStyle(filter === f.id)}>
              {f.label}
            </button>
          ))}
        </div>

        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {upcoming.length === 0 ? (
            <li style={{ padding: "26px 0", borderBottom: "1px solid #D8DADE", fontSize: 15, color: "#5A606B" }}>
              No upcoming dates yet. New dates appear here as soon as they are published.
            </li>
          ) : null}
          {upcoming.map((entry) => {
            const p = parts(entry.eventDate)
            return (
              <li key={entry._id} style={{ borderBottom: "1px solid #D8DADE" }}>
                <Link href="/calendar" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 40px", padding: "26px 0", textDecoration: "none" }}>
                  <span style={{ width: 96, display: "flex", alignItems: "baseline", gap: 10 }}>
                    <span style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 36, letterSpacing: "-0.03em", lineHeight: 1 }}>{p.day}</span>
                    <span style={{ display: "flex", flexDirection: "column", fontSize: 12, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", lineHeight: 1.3, color: "#5A606B" }}>
                      <span>{p.mon}</span>
                      <span>{p.dow}</span>
                    </span>
                  </span>
                  <span style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: 4 }}>
                    <span style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 22, letterSpacing: "-0.015em" }}>{entry.title}</span>
                    <span style={{ fontSize: 14, color: "#5A606B" }}>{detail(entry)}</span>
                  </span>
                  <span style={{ width: 200, fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#3E434B" }}>
                    {entry.categories.map((c) => c.title).join(" · ")}
                  </span>
                  <span style={{ width: 170, fontSize: 15, color: "#5A606B" }}>{entry.venue}</span>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke={BRAND} strokeWidth="1.6" /></svg>
                </Link>
              </li>
            )
          })}
        </ul>

        <Link href="/calendar" style={{ display: "inline-block", marginTop: 32, fontSize: 15, fontWeight: 600, textDecoration: "none", borderBottom: "2px solid #16181C", paddingBottom: 4 }}>
          Full calendar
        </Link>
      </div>
    </section>
  )
}
