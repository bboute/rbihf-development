"use client"

import type { CSSProperties, JSX } from "react"
import { useEffect, useMemo, useState } from "react"
import type { CalendarEntry } from "@/lib/calendar"
import { dateParts, entryDetail } from "@/components/dce/shared/CalendarSection"
import { PROGRAMMES, slugsFor, type ProgrammeId } from "./programmes"
import { useUi } from "@/components/dce/UiProvider"

const HEAD = "var(--font-heading), 'Inter Tight', sans-serif"
const R = "#C8102E"
const TZ = "Europe/Brussels"

const tab = (on: boolean): CSSProperties => ({
  minHeight: 48, padding: 0, marginBottom: -1, background: "none", border: "none",
  borderBottom: `2px solid ${on ? R : "transparent"}`, fontFamily: HEAD, fontWeight: 600, fontSize: 18,
  letterSpacing: "-0.01em", cursor: "pointer", color: on ? "#16181C" : "#8C919A",
})
const chip = (on: boolean): CSSProperties => ({
  appearance: "none", font: "inherit", fontSize: 14, fontWeight: 600, padding: "9px 14px", cursor: "pointer",
  border: `1px solid ${on ? "#16181C" : "#D8DADE"}`, background: on ? "#16181C" : "#FFFFFF", color: on ? "#FFFFFF" : "#16181C",
})
const textBtn = (muted = false): CSSProperties => ({
  background: "none", border: 0, padding: 0, font: "inherit", fontSize: 14, fontWeight: 600,
  color: muted ? "#5A606B" : "#16181C", cursor: "pointer", textDecoration: "underline", textUnderlineOffset: 3,
})
const arrow = (color = R) => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke={color} strokeWidth="1.6" /></svg>
)

const monthKey = (iso: string) => {
  const d = new Date(iso)
  return d.toLocaleDateString("en-CA", { year: "numeric", month: "2-digit", timeZone: TZ })
}
const monthLabel = (iso: string, loc: string) => new Date(iso).toLocaleDateString(loc, { month: "long", year: "numeric", timeZone: TZ })
const isPast = (e: CalendarEntry, now: number) => new Date(e.endDate ?? e.eventDate).getTime() < now

export function CalendarBrowser({ entries }: { entries: CalendarEntry[] }): JSX.Element {
  const { ui, dateLocale } = useUi()
  const [programme, setProgramme] = useState<ProgrammeId>("all")
  const [group, setGroup] = useState("all")
  const [showPast, setShowPast] = useState(false)
  const [open, setOpen] = useState<string[] | null>(null)
  const [origin, setOrigin] = useState("https://development.rbihf.be")
  const [copied, setCopied] = useState(false)
  useEffect(() => setOrigin(window.location.origin), [])

  const now = Date.now()
  const current = PROGRAMMES.find((p) => p.id === programme) ?? PROGRAMMES[0]!

  const filtered = useMemo(() => {
    const slugs = slugsFor(programme, group)
    return entries
      .filter((e) => e.status !== "cancelled")
      .filter((e) => !slugs || e.categories.some((c) => slugs.includes(c.slug)))
      .filter((e) => showPast || !isPast(e, now))
      .sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entries, programme, group, showPast])

  const months = useMemo(() => {
    const list: Array<{ key: string; label: string; events: CalendarEntry[] }> = []
    for (const e of filtered) {
      const key = monthKey(e.eventDate)
      let m = list.find((x) => x.key === key)
      if (!m) {
        m = { key, label: monthLabel(e.eventDate, dateLocale), events: [] }
        list.push(m)
      }
      m.events.push(e)
    }
    return list
  }, [filtered, dateLocale])

  const openKeys = open ?? months.slice(0, 3).map((m) => m.key)
  const upcomingCount = filtered.filter((e) => !isPast(e, now)).length

  const feedPath = `/feed/calendar.ics${programme !== "all" ? `?programme=${programme}${group !== "all" ? `&group=${group}` : ""}` : ""}`
  const feedUrl = `${origin}${feedPath}`
  const webcal = feedUrl.replace(/^https?:/, "webcal:")
  const progLabel = ui[current.key] ?? ""
  const selection = programme === "all" ? ui.f_allPrograms : group === "all" ? progLabel : ui[current.groups.find((g) => g.slug === group)?.key ?? ""] ?? progLabel

  const pickProgramme = (id: ProgrammeId) => {
    setProgramme(id)
    setGroup("all")
    setOpen(null)
  }

  return (
    <>
      <section aria-label="Filters" style={{ position: "relative", marginTop: -120, padding: "0 40px" }}>
        <div className="dce-panel-in" style={{ maxWidth: 1280, margin: "0 auto", background: "#FFFFFF", boxShadow: "0 24px 48px rgba(18,19,22,0.10)", padding: "36px 36px 32px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 26 }}>
          <div role="tablist" aria-label="Program" style={{ display: "flex", flexWrap: "wrap", gap: 32, borderBottom: "1px solid #D8DADE" }}>
            {PROGRAMMES.map((p) => (
              <button key={p.id} type="button" role="tab" aria-selected={programme === p.id} onClick={() => pickProgramme(p.id)} style={tab(programme === p.id)}>
                {ui[p.key]}
              </button>
            ))}
          </div>
          {current.groups.length ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A606B" }}>
                {programme === "nt" ? ui.f_team : ui.f_category}
              </span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {[{ slug: "all", key: "f_all" }, ...current.groups].map((g) => (
                  <button key={g.slug} type="button" aria-pressed={group === g.slug} onClick={() => { setGroup(g.slug); setOpen(null) }} style={chip(group === g.slug)}>
                    {ui[g.key]}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 32px", paddingTop: 22, borderTop: "1px solid #E5E6E9" }}>
            <span style={{ marginRight: "auto", fontSize: 15, color: "#3E434B" }}>
              <strong style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 18, color: "#16181C" }}>{upcomingCount}</strong>{" "}
              {upcomingCount === 1 ? ui.cal_comingUpOne : ui.cal_comingUp}
            </span>
            <button type="button" role="switch" aria-checked={showPast} onClick={() => { setShowPast(!showPast); setOpen(null) }} style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: 0, padding: 0, font: "inherit", fontSize: 15, fontWeight: 600, color: "#16181C", cursor: "pointer" }}>
              <span aria-hidden="true" style={{ position: "relative", width: 40, height: 22, borderRadius: 11, background: showPast ? "#16181C" : "#D8DADE", display: "inline-block", transition: "background-color .2s" }}>
                <span style={{ position: "absolute", top: 3, left: showPast ? 21 : 3, width: 16, height: 16, borderRadius: "50%", background: "#FFFFFF", transition: "left .2s" }} />
              </span>
              {ui.cal_showPast}
            </button>
            <button type="button" onClick={() => { pickProgramme("all"); setShowPast(false) }} style={{ ...textBtn(true), fontSize: 15 }}>
              {ui.cal_clear}
            </button>
          </div>
        </div>
      </section>

      <section aria-label="Events" style={{ marginTop: 72, background: "#F6F4F3", padding: "0 40px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "88px 36px 112px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "56px 64px", alignItems: "flex-start" }}>
          <div style={{ flex: "3 1 720px" }}>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 24, marginBottom: 4 }}>
              <button type="button" onClick={() => setOpen(months.map((m) => m.key))} style={textBtn()}>{ui.cal_openAll}</button>
              <button type="button" onClick={() => setOpen([])} style={textBtn(true)}>{ui.cal_closeAll}</button>
            </div>
            {months.length === 0 ? (
              <p style={{ padding: "28px 0", fontSize: 16, color: "#5A606B" }}>{ui.cal_noMatch}</p>
            ) : null}
            {months.map((m) => {
              const isOpen = openKeys.includes(m.key)
              return (
                <div key={m.key} style={{ marginBottom: 8 }}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? openKeys.filter((k) => k !== m.key) : [...openKeys, m.key])}
                    style={{ width: "100%", display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "6px 16px", padding: "22px 0 14px", background: "none", border: 0, borderBottom: "2px solid #16181C", font: "inherit", color: "#16181C", textAlign: "left", cursor: "pointer" }}
                  >
                    <span style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 36, letterSpacing: "-0.03em", lineHeight: 1 }}>{m.label}</span>
                    <span style={{ fontSize: 14, color: "#5A606B" }}>{m.events.length} {m.events.length === 1 ? ui.cal_event : ui.cal_events}</span>
                    <span style={{ flex: "1 1 200px", fontSize: 14, color: "#5A606B", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {isOpen ? "" : m.events.map((e) => e.title).join(" · ")}
                    </span>
                    <span aria-hidden="true" style={{ marginLeft: "auto", display: "flex", transition: "transform .2s", transform: `rotate(${isOpen ? 180 : 0}deg)` }}>
                      <svg width="18" height="18" viewBox="0 0 16 16"><path d="M3 6l5 5 5-5" fill="none" stroke="#16181C" strokeWidth="1.6" /></svg>
                    </span>
                  </button>
                  {isOpen ? (
                    <>
                      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                        {m.events.map((e) => {
                          const p = dateParts(e.eventDate, dateLocale)
                          const past = isPast(e, now)
                          return (
                            <li key={e._id} style={{ borderBottom: "1px solid #D8DADE" }}>
                              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 32px", padding: "24px 0", color: past ? "#8C919A" : undefined }}>
                                <span style={{ width: 96, display: "flex", alignItems: "baseline", gap: 10 }}>
                                  <span style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 36, letterSpacing: "-0.03em", lineHeight: 1 }}>{p.day}</span>
                                  <span style={{ display: "flex", flexDirection: "column", fontSize: 12, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", lineHeight: 1.3, color: "#5A606B" }}>
                                    <span>{p.mon}</span>
                                    <span>{p.dow}</span>
                                  </span>
                                </span>
                                <span style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: 4 }}>
                                  <span style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
                                    <span style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 22, letterSpacing: "-0.015em" }}>{e.title}</span>
                                    {e.status === "provisional" ? (
                                      <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", padding: "3px 8px", background: "#FFFFFF", border: "1px solid #D8DADE", color: "#5A606B" }}>{ui.cal_tbc}</span>
                                    ) : null}
                                  </span>
                                  <span style={{ fontSize: 14, color: "#5A606B" }}>{entryDetail(e, ui, dateLocale)}</span>
                                </span>
                                <span style={{ width: 170, fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: past ? "#8C919A" : "#3E434B" }}>
                                  {e.categories.map((c) => c.title).join(" · ")}
                                </span>
                                <span style={{ width: 150, fontSize: 15, color: "#5A606B" }}>{e.venue}</span>
                              </div>
                            </li>
                          )
                        })}
                      </ul>
                      <div style={{ height: 40 }} />
                    </>
                  ) : null}
                </div>
              )
            })}
            <p style={{ margin: "24px 0 0", fontSize: 14, color: "#5A606B" }}>
              {ui.cal_note}
            </p>
          </div>

          <aside id="subscribe" style={{ flex: "1 1 300px", position: "sticky", top: 32, background: "#FFFFFF", padding: 32, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 18, scrollMarginTop: 32 }}>
            <svg aria-hidden="true" width="28" height="28" viewBox="0 0 16 16"><path d="M8 2v8M4.5 6.5 8 10l3.5-3.5M2.5 13.5h11" fill="none" stroke={R} strokeWidth="1.4" /></svg>
            <span style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 26, letterSpacing: "-0.02em", lineHeight: 1.1 }}>{ui.cal_addTitle}</span>
            <span style={{ fontSize: 15, lineHeight: 1.55, color: "#3E434B" }}>
              {ui.cal_youSubscribe} <strong style={{ color: "#16181C" }}>{selection}</strong>. {ui.cal_autoUpdate}
            </span>
            <div style={{ display: "flex", flexDirection: "column", borderTop: "1px solid #E5E6E9" }}>
              {[
                { label: ui.cal_google, href: `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(webcal)}` },
                { label: ui.cal_apple, href: webcal },
                { label: ui.cal_outlook, href: `https://outlook.live.com/calendar/0/addfromweb?url=${encodeURIComponent(feedUrl)}&name=${encodeURIComponent("Development Center of Excellence")}` },
              ].map((l) => (
                <a key={l.label} href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0", borderBottom: "1px solid #E5E6E9", fontSize: 15, fontWeight: 600, textDecoration: "none" }}>
                  {l.label} {arrow()}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard?.writeText(feedUrl).then(() => {
                    setCopied(true)
                    setTimeout(() => setCopied(false), 2000)
                  })
                }}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0", background: "none", border: 0, font: "inherit", fontSize: 15, fontWeight: 600, color: "#16181C", cursor: "pointer", textAlign: "left" }}
              >
                {copied ? ui.cal_copied : ui.cal_copy} {arrow()}
              </button>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
