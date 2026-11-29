"use client"

import type { CSSProperties, JSX } from "react"
import Link from "next/link"
import { useState } from "react"

const HEAD = "var(--font-heading), 'Inter Tight', sans-serif"
const BRAND = "#C8102E"

type Kind = "club" | "sel" | "tp" | "nt"

const KINDS: Record<Kind, { label: string; node: CSSProperties; color: string; seg: string }> = {
  club: { label: "Start", node: { background: "#FFFFFF", border: "2px solid #8C919A" }, color: "#5A606B", seg: "#C9CCD1" },
  sel: { label: "Every season", node: { background: "#FFFFFF", border: "2px solid #16181C" }, color: "#16181C", seg: "#C9CCD1" },
  tp: { label: "Talent Pool", node: { background: BRAND }, color: BRAND, seg: BRAND },
  nt: { label: "National team", node: { background: "#16181C" }, color: "#16181C", seg: "#16181C" },
}

type Step = { name: string; kind: Kind; text: string; href: string }

const ROUTES: Record<"boys" | "girls", Step[]> = {
  boys: [
    { name: "Your club", kind: "club", text: "Play, train and develop in your own club. This is where every player starts.", href: "/pathway" },
    { name: "Selection day", kind: "sel", text: "Clubs send players, federation scouts call them up. 3 vs 3 on the ice plus physical testing.", href: "/talent-pool#how-players-get-in" },
    { name: "Talent Pool", kind: "tp", text: "U14, U15 and U16. Talent Pool days, camps and the goalie track, next to club hockey.", href: "/talent-pool" },
    { name: "U18 Men", kind: "nt", text: "The first national team. Training camps and the IIHF U18 World Championship.", href: "/national-teams/u18m" },
    { name: "U20 Men", kind: "nt", text: "The last youth step: the IIHF U20 World Championship, the bridge to senior hockey.", href: "/national-teams/u20" },
  ],
  girls: [
    { name: "Your club", kind: "club", text: "Play, train and develop in your own club. This is where every player starts.", href: "/pathway" },
    { name: "Selection day", kind: "sel", text: "Clubs send players, federation scouts call them up. 3 vs 3 on the ice plus physical testing.", href: "/talent-pool#how-players-get-in" },
    { name: "Talent Pool Girls", kind: "tp", text: "One combined Talent Pool for girls U14 to U16, with its own days and camps.", href: "/talentpools/girls" },
    { name: "U18 Women", kind: "nt", text: "The national team for girls: training camps and the IIHF U18 Women's World Championship.", href: "/national-teams/u18w" },
  ],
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

export function PathwaySteps(): JSX.Element {
  const [route, setRoute] = useState<"boys" | "girls">("boys")
  const steps = ROUTES[route]

  return (
    <section className="dce-reveal" style={{ padding: "128px 40px 120px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "24px 48px", marginBottom: 36, padding: "0 36px" }}>
          <div style={{ flex: "1 1 640px", display: "flex", flexDirection: "column" }}>
            <h2 className="dce-h2" style={{ margin: 0, fontFamily: HEAD, fontWeight: 600, fontSize: 56, letterSpacing: "-0.035em", lineHeight: 1.02, maxWidth: 820 }}>
              From your club to the national team, step by step.
            </h2>
          </div>
          <Link href="/pathway" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600, textDecoration: "none" }}>
            See the full pathway
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke={BRAND} strokeWidth="1.6" /></svg>
          </Link>
        </div>

        <div role="tablist" aria-label="Pathway" style={{ display: "flex", gap: 32, margin: "0 36px 48px", borderBottom: "1px solid #E5E6E9" }}>
          {(["boys", "girls"] as const).map((id) => (
            <button key={id} type="button" role="tab" aria-selected={route === id} onClick={() => setRoute(id)} style={tabStyle(route === id)}>
              {id === "boys" ? "Boys" : "Girls"}
            </button>
          ))}
        </div>

        <ol style={{ listStyle: "none", margin: 0, padding: "0 36px", display: "flex", flexWrap: "wrap", rowGap: 40 }}>
          {steps.map((step, i) => {
            const kind = KINDS[step.kind]
            const next = steps[i + 1]
            return (
              <li key={step.name} style={{ flex: "1 1 200px", minWidth: 200, paddingRight: 28, boxSizing: "border-box" }}>
                <div style={{ position: "relative", height: 22, marginBottom: 28 }}>
                  {next ? (
                    <span aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: 10, height: 2, background: KINDS[next.kind].seg }} />
                  ) : null}
                  <span aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, width: 22, height: 22, borderRadius: "50%", boxSizing: "border-box", ...kind.node }} />
                </div>
                <span style={{ fontFamily: HEAD, fontWeight: 500, fontSize: 15, color: step.kind === "club" ? "#8C919A" : "#16181C" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Link href={step.href} style={{ display: "block", marginTop: 8, fontFamily: HEAD, fontWeight: 600, fontSize: 24, letterSpacing: "-0.02em", lineHeight: 1.1, textDecoration: "none" }}>
                  {step.name}
                </Link>
                <span style={{ display: "block", marginTop: 6, fontSize: 13, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: kind.color }}>
                  {kind.label}
                </span>
                <p style={{ margin: "12px 0 0", fontSize: 15, lineHeight: 1.55, color: "#5A606B", maxWidth: 230 }}>{step.text}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
