"use client"

import type { CSSProperties, JSX } from "react"
import Link from "@/components/dce/LocaleLink"
import { useState } from "react"
import type { Copy } from "@/lib/copy"

const HEAD = "var(--font-heading), 'Inter Tight', sans-serif"
const BRAND = "#C8102E"

type Kind = "club" | "sel" | "tp" | "nt"

const KINDS: Record<Kind, { node: CSSProperties; color: string; seg: string }> = {
  club: { node: { background: "#FFFFFF", border: "2px solid #8C919A" }, color: "#5A606B", seg: "#C9CCD1" },
  sel: { node: { background: "#FFFFFF", border: "2px solid #16181C" }, color: "#16181C", seg: "#C9CCD1" },
  tp: { node: { background: BRAND }, color: BRAND, seg: BRAND },
  nt: { node: { background: "#16181C" }, color: "#16181C", seg: "#16181C" },
}

type Step = { id: string; kind: Kind; href: string }

const STEP_BG: Record<Kind, string> = {
  club: "transparent",
  sel: "#FAFAFA",
  tp: "rgba(200,16,46,0.07)",
  nt: "#F6F4F3",
}

const ROUTES: Record<"boys" | "girls", Step[]> = {
  boys: [
    { id: "club", kind: "club", href: "/pathway" },
    { id: "sel", kind: "sel", href: "/talent-pool#selection" },
    { id: "tp", kind: "tp", href: "/talent-pool" },
    { id: "u18m", kind: "nt", href: "/national-teams/u18m" },
    { id: "u20", kind: "nt", href: "/national-teams/u20" },
  ],
  girls: [
    { id: "club", kind: "club", href: "/pathway" },
    { id: "sel", kind: "sel", href: "/talent-pool#selection" },
    { id: "tpg", kind: "tp", href: "/talentpools/girls" },
    { id: "u18w", kind: "nt", href: "/national-teams/u18w" },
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

export function PathwaySteps({ c }: { c: Copy }): JSX.Element {
  const [route, setRoute] = useState<"boys" | "girls">("boys")
  const steps = ROUTES[route]

  return (
    <section className="dce-reveal" style={{ padding: "128px 40px 120px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "24px 48px", marginBottom: 36, padding: "0 36px" }}>
          <div style={{ flex: "1 1 640px", display: "flex", flexDirection: "column" }}>
            <h2 className="dce-h2" style={{ margin: 0, fontFamily: HEAD, fontWeight: 600, fontSize: 56, letterSpacing: "-0.035em", lineHeight: 1.02, maxWidth: 820 }}>
              {c.s001}
            </h2>
          </div>
          <Link href="/pathway" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600, textDecoration: "none" }}>
            {c.s002}
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke={BRAND} strokeWidth="1.6" /></svg>
          </Link>
        </div>

        <div role="tablist" aria-label="Pathway" style={{ display: "flex", gap: 32, margin: "0 36px 48px", borderBottom: "1px solid #E5E6E9" }}>
          {(["boys", "girls"] as const).map((id) => (
            <button key={id} type="button" role="tab" aria-selected={route === id} onClick={() => setRoute(id)} style={tabStyle(route === id)}>
              {id === "boys" ? c.ps_boys : c.ps_girls}
            </button>
          ))}
        </div>

        {/* The climb: each stage sits a step higher than the one before. */}
        <ol className="dce-climb" style={{ listStyle: "none", margin: 0, padding: "0 36px", display: "flex", alignItems: "flex-end", gap: 8 }}>
          {steps.map((step, i) => {
            const kind = KINDS[step.kind]
            const name = c[`ps_${step.id}_name`]
            const text = c[`ps_${step.id}_text`]
            const rise = steps.length > 1 ? i / (steps.length - 1) : 1
            return (
              <li
                key={step.id}
                className="dce-climb-step"
                style={{
                  flex: "1 1 0",
                  minWidth: 0,
                  minHeight: Math.round(230 + rise * 200),
                  boxSizing: "border-box",
                  padding: "22px 22px 28px",
                  borderTop: `3px solid ${kind.color}`,
                  background: STEP_BG[step.kind],
                }}
              >
                <span style={{ display: "block", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: kind.color }}>
                  {c[`ps_k_${step.kind}`]}
                </span>
                <Link href={step.href} style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10, fontFamily: HEAD, fontWeight: 600, fontSize: 24, letterSpacing: "-0.02em", lineHeight: 1.1, textDecoration: "none" }}>
                  {name}
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr" style={{ flex: "none" }}><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke={BRAND} strokeWidth="1.6" /></svg>
                </Link>
                <p style={{ margin: "12px 0 0", fontSize: 15, lineHeight: 1.55, color: "#5A606B" }}>{text}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
