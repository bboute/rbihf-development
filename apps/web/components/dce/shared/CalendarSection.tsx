"use client"

import type { CSSProperties, JSX } from "react"
import Link from "@/components/dce/LocaleLink"
import { useMemo, useState } from "react"
import type { CalendarEntry } from "@/lib/calendar"
import type { Copy } from "@/lib/copy"
import { fmt } from "@/lib/copy/format"
import { useUi } from "@/components/dce/UiProvider"

const HEAD = "var(--font-heading), 'Inter Tight', sans-serif"
const BRAND = "#C8102E"

export interface CalendarFilter {
  id: string
  label: string
  /** Category slugs this filter matches; leave out for "All". */
  slugs?: string[]
}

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

const TZ = "Europe/Brussels"

export function dateParts(iso: string, loc = "en-BE") {
  const d = new Date(iso)
  return {
    day: d.toLocaleDateString(loc, { day: "2-digit", timeZone: TZ }),
    mon: d.toLocaleDateString(loc, { month: "short", timeZone: TZ }),
    dow: d.toLocaleDateString(loc, { weekday: "short", timeZone: TZ }),
    long: d.toLocaleDateString(loc, { weekday: "long", day: "numeric", month: "long", timeZone: TZ }),
    time: d.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: TZ }),
  }
}

export function entryDetail(entry: CalendarEntry, ui: Copy = {}, loc = "en-BE"): string {
  if (entry.endDate) {
    const days =
      Math.round((new Date(entry.endDate).getTime() - new Date(entry.eventDate).getTime()) / 86400000) + 1
    if (days > 1) return fmt(ui.cal_days ?? "{n} days", { n: days })
  }
  const { time } = dateParts(entry.eventDate, loc)
  if (time !== "00:00") return entry.endDate ? `${time} – ${dateParts(entry.endDate, loc).time}` : time
  return entry.opponent ? fmt(ui.cal_vs ?? "vs {team}", { team: entry.opponent }) : ui.cal_fullDay ?? "Full day"
}

const isPast = (e: CalendarEntry, now: number) => new Date(e.endDate ?? e.eventDate).getTime() < now

export function CalendarSection({
  id,
  title,
  subscribeLabel,
  filters,
  entries,
  note,
  limit = 6,
  showLastPast = true,
  style,
}: {
  id?: string
  title?: string
  subscribeLabel?: string
  filters?: CalendarFilter[]
  entries: CalendarEntry[]
  note?: string
  limit?: number
  showLastPast?: boolean
  style?: CSSProperties
}): JSX.Element {
  const { ui, dateLocale } = useUi()
  const [filter, setFilter] = useState(filters?.[0]?.id ?? "all")

  const rows = useMemo(() => {
    const now = Date.now()
    const slugs = filters?.find((f) => f.id === filter)?.slugs
    const list = entries
      .filter((e) => e.status !== "cancelled")
      .filter((e) => !slugs || e.categories.some((c) => slugs.includes(c.slug)))
      .sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime())
    const past = list.filter((e) => isPast(e, now))
    const upcoming = list.filter((e) => !isPast(e, now)).slice(0, limit)
    const lastPast = past[past.length - 1]
    return showLastPast && lastPast ? [lastPast, ...upcoming] : upcoming
  }, [entries, filter, filters, limit, showLastPast])

  const now = Date.now()

  return (
    <section id={id} style={{ background: "#F6F4F3", padding: "0 40px", ...style }}>
      <div className="dce-reveal" style={{ maxWidth: 1280, margin: "0 auto", padding: "120px 36px", boxSizing: "border-box" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "16px 32px", marginBottom: 36 }}>
          <h2 className="dce-h2" style={{ margin: "0 auto 0 0", fontFamily: HEAD, fontWeight: 600, fontSize: 56, letterSpacing: "-0.035em", lineHeight: 1 }}>
            {title}
          </h2>
          <Link href="/calendar#subscribe" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600, textDecoration: "none" }}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M8 2v8M4.5 6.5 8 10l3.5-3.5M2.5 13.5h11" fill="none" stroke="#16181C" strokeWidth="1.6" /></svg>
            {subscribeLabel ?? ui.cal_subscribe}
          </Link>
        </div>

        {filters && filters.length > 1 ? (
          <div role="tablist" aria-label={`${title} filter`} style={{ display: "flex", flexWrap: "wrap", gap: 32, borderBottom: "1px solid #D8DADE" }}>
            {filters.map((f) => (
              <button key={f.id} type="button" role="tab" aria-selected={filter === f.id} onClick={() => setFilter(f.id)} style={tabStyle(filter === f.id)}>
                {f.label}
              </button>
            ))}
          </div>
        ) : (
          <div style={{ borderBottom: "1px solid #D8DADE" }} />
        )}

        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {rows.length === 0 ? (
            <li style={{ padding: "26px 0", borderBottom: "1px solid #D8DADE", fontSize: 15, color: "#5A606B" }}>
              {ui.cal_none}
            </li>
          ) : null}
          {rows.map((entry) => {
            const p = dateParts(entry.eventDate, dateLocale)
            const past = isPast(entry, now)
            return (
              <li key={entry._id} style={{ borderBottom: "1px solid #D8DADE" }}>
                <Link
                  href="/calendar"
                  style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 40px", padding: "26px 0", textDecoration: "none", color: past ? "#8C919A" : undefined }}
                >
                  <span style={{ width: 96, display: "flex", alignItems: "baseline", gap: 10 }}>
                    <span style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 36, letterSpacing: "-0.03em", lineHeight: 1 }}>{p.day}</span>
                    <span style={{ display: "flex", flexDirection: "column", fontSize: 12, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", lineHeight: 1.3, color: past ? "#8C919A" : "#5A606B" }}>
                      <span>{p.mon}</span>
                      <span>{p.dow}</span>
                    </span>
                  </span>
                  <span style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: 4 }}>
                    <span style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 22, letterSpacing: "-0.015em" }}>
                      {entry.title}
                      {past ? <span style={{ marginLeft: 10, fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>{ui.cal_done}</span> : null}
                    </span>
                    <span style={{ fontSize: 14, color: past ? "#8C919A" : "#5A606B" }}>{entryDetail(entry, ui, dateLocale)}</span>
                  </span>
                  <span style={{ width: 200, fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: past ? "#8C919A" : "#3E434B" }}>
                    {entry.categories.map((c) => c.title).join(" · ")}
                  </span>
                  <span style={{ width: 170, fontSize: 15, color: past ? "#8C919A" : "#5A606B" }}>{entry.venue}</span>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke={past ? "#8C919A" : BRAND} strokeWidth="1.6" /></svg>
                </Link>
              </li>
            )
          })}
        </ul>
        {note ? <p style={{ margin: "20px 0 0", fontSize: 14, color: "#5A606B" }}>{note}</p> : null}
      </div>
    </section>
  )
}
