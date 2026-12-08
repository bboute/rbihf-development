"use client"

import type { CSSProperties, JSX } from "react"
import Link from "@/components/dce/LocaleLink"
import { useMemo, useState } from "react"
import type { Copy } from "@/lib/copy"
import { fmt } from "@/lib/copy/format"

const HEAD = "var(--font-heading), 'Inter Tight', sans-serif"
const R = "#C8102E"

type Look = "club" | "tp" | "nt" | "senior"
type Cat = { name: string; kind: string; look: Look; href: string }

/** Season that is running now: a new season starts in August. */
function currentSeason(now = new Date()): number {
  return now.getMonth() >= 7 ? now.getFullYear() : now.getFullYear() - 1
}

/* Age = the age a player turns during the season's first calendar year.
   Boys: U14 = 13–14, U16 = 15–16, and U15 is the overlap (second-year U14 and
   first-year U16). Girls: one Talent Pool for 14–16. */
function category(age: number, girls: boolean, c: Copy): Cat {
  const tp = (name: string, slug: string): Cat => ({ name, kind: c.bf_kindTp ?? "", look: "tp", href: `/talentpools/${slug}` })
  if (girls) {
    if (age <= 13) return { name: c.bf_club ?? "", kind: c.bf_kindClub ?? "", look: "club", href: "/talent-pool#selection" }
    if (age <= 16) return tp(c.bf_girlsTp ?? "", "girls")
  } else {
    if (age <= 12) return { name: c.bf_club ?? "", kind: c.bf_kindClub ?? "", look: "club", href: "/talent-pool#selection" }
    if (age === 13) return tp("U14", "u14")
    if (age === 14) return tp("U14 · U15", "u14")
    if (age === 15) return tp("U15 · U16", "u16")
    if (age === 16) return tp("U16", "u16")
  }
  if (age <= 18)
    return {
      name: (girls ? c.bf_u18w : c.bf_u18m) ?? "",
      kind: c.bf_kindNt ?? "",
      look: "nt",
      href: girls ? "/national-teams/u18w" : "/national-teams/u18m",
    }
  if (age <= 20 && !girls) return { name: c.bf_u20 ?? "", kind: c.bf_kindNt ?? "", look: "nt", href: "/national-teams/u20" }
  return { name: c.bf_senior ?? "", kind: c.bf_kindSenior ?? "", look: "senior", href: "https://www.rbihf.be" }
}

/* Colour always means the category (same as the rest of the site: red for
   Talent Pool, dark for national teams). The current season is marked
   separately, with a ring and a "This season" tag. */
const LOOKS: Record<Look, CSSProperties> = {
  club: { background: "#FFFFFF", color: "#5A606B", boxShadow: "inset 0 0 0 1px #D8DADE" },
  tp: { background: "rgba(200,16,46,0.08)", color: "#16181C" },
  nt: { background: "#16181C", color: "#FFFFFF" },
  senior: { background: "#FFFFFF", color: "#5A606B", boxShadow: "inset 0 0 0 1px #D8DADE" },
}
const KIND_COLOR: Record<Look, string> = { club: "#5A606B", tp: R, nt: "#C9CCD1", senior: "#5A606B" }

const tab = (on: boolean): CSSProperties => ({
  appearance: "none",
  background: "none",
  border: 0,
  borderBottom: `2px solid ${on ? R : "transparent"}`,
  marginBottom: -1,
  padding: "0 0 12px",
  font: "inherit",
  fontSize: 16,
  fontWeight: 600,
  cursor: "pointer",
  color: on ? "#16181C" : "#8C919A",
})

const chip = (on: boolean): CSSProperties => ({
  appearance: "none",
  font: "inherit",
  fontFamily: HEAD,
  fontSize: 18,
  fontWeight: 600,
  letterSpacing: "-0.01em",
  padding: "12px 20px",
  cursor: "pointer",
  border: `1px solid ${on ? "#16181C" : "#D8DADE"}`,
  background: on ? "#16181C" : "#FFFFFF",
  color: on ? "#FFFFFF" : "#16181C",
})

export function BirthYearFinder({ c }: { c: Copy }): JSX.Element {
  const season = currentSeason()
  const years = useMemo(() => Array.from({ length: 9 }, (_, i) => season - 19 + i), [season])
  const [route, setRoute] = useState<"boys" | "girls">("boys")
  const [year, setYear] = useState<number>(season - 14)
  const girls = route === "girls"

  const road = Array.from({ length: 6 }, (_, i) => {
    const s = season + i
    const cat = category(s - year + 1, girls, c)
    return { season: `${s}–${String(s + 1).slice(2)}`, cat, now: i === 0 }
  })
  const cur = category(season - year + 1, girls, c)
  const copy: Record<Look, [string, string, string, string]> = {
    club: [
      c.bf_clubLead ?? "",
      c.bf_clubBody ?? "",
      c.bf_clubLink ?? "",
      "/talent-pool#selection",
    ],
    tp: [
      fmt(c.bf_tpLead, { name: cur.name }),
      c.bf_tpBody ?? "",
      fmt(c.bf_goTo, { name: cur.name }),
      cur.href,
    ],
    nt: [
      fmt(c.bf_ntLead, { name: cur.name }),
      c.bf_ntBody ?? "",
      fmt(c.bf_goTo, { name: cur.name }),
      cur.href,
    ],
    senior: [
      c.bf_seniorLead ?? "",
      c.bf_seniorBody ?? "",
      c.bf_seniorLink ?? "",
      "https://www.rbihf.be",
    ],
  }
  const [lead, body, linkLabel, href] = copy[cur.look]
  const external = href.startsWith("http")

  return (
    <section aria-labelledby="finder" style={{ position: "relative", marginTop: -136, padding: "0 40px" }}>
      <div className="dce-panel-in" style={{ maxWidth: 1280, margin: "0 auto", background: "#FFFFFF", boxShadow: "0 24px 48px rgba(18,19,22,0.10)", padding: "48px 36px 44px", boxSizing: "border-box" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "20px 48px", marginBottom: 28 }}>
          <div style={{ flex: "1 1 420px", display: "flex", flexDirection: "column", gap: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: R }}>{c.b001}</span>
            <h2 id="finder" style={{ margin: 0, fontFamily: HEAD, fontWeight: 600, fontSize: 36, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
              {c.b002}
            </h2>
          </div>
          <div role="tablist" aria-label="Pathway" style={{ display: "flex", gap: 28, borderBottom: "1px solid #D8DADE" }}>
            {(["boys", "girls"] as const).map((id) => (
              <button key={id} type="button" role="tab" aria-selected={route === id} onClick={() => setRoute(id)} style={tab(route === id)}>
                {id === "boys" ? c.bf_boys : c.bf_girls}
              </button>
            ))}
          </div>
        </div>

        <div role="radiogroup" aria-label="Birth year" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 36 }}>
          {years.map((y) => (
            <button key={y} type="button" role="radio" aria-checked={y === year} onClick={() => setYear(y)} style={chip(y === year)}>
              {y}
            </button>
          ))}
        </div>

        <ol aria-label="Your seasons" style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 6 }}>
          {road.map((r) => (
            <li
              key={r.season}
              style={{
                flex: "1 1 150px",
                minHeight: 132,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                gap: 6,
                padding: "20px 22px",
                boxSizing: "border-box",
                position: "relative",
                ...LOOKS[r.cat.look],
                ...(r.now ? { boxShadow: `inset 0 0 0 3px ${R}` } : {}),
              }}
            >
              {r.now ? (
                <span style={{ position: "absolute", top: 0, left: 0, background: R, color: "#FFFFFF", fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", padding: "5px 10px" }}>
                  {c.bf_thisSeason}
                </span>
              ) : null}
              <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.04em", opacity: 0.8 }}>{r.season}</span>
              <span style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 30, letterSpacing: "-0.03em", lineHeight: 1 }}>{r.cat.name}</span>
              <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: KIND_COLOR[r.cat.look] }}>
                {r.cat.kind}
              </span>
            </li>
          ))}
        </ol>

        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 40px", marginTop: 32, paddingTop: 28, borderTop: "1px solid #E5E6E9" }}>
          <p style={{ margin: "0 auto 0 0", flex: "1 1 480px", fontSize: 17, lineHeight: 1.55, color: "#3E434B" }}>
            <strong style={{ color: "#16181C", fontWeight: 600 }}>{lead}</strong> {body}
          </p>
          {external ? (
            <a href={href} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600, textDecoration: "none" }}>
              {linkLabel} ↗
            </a>
          ) : (
            <Link href={href} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600, textDecoration: "none" }}>
              {linkLabel}
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke={R} strokeWidth="1.6" /></svg>
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
