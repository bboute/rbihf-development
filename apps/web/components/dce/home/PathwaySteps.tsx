import type { JSX } from "react"
import Link from "@/components/dce/LocaleLink"
import type { Copy } from "@/lib/copy"

const HEAD = "var(--font-heading), 'Inter Tight', sans-serif"
const BRAND = "#C8102E"

type Kind = "tp" | "nt"

/* What each group is about. Players can join at any stage, so this shows the
   groups and their focus rather than one route from the club. No birth years:
   they move every season. */
const GROUPS: Array<{ id: string; kind: Kind; href: string }> = [
  { id: "u14", kind: "tp", href: "/talentpools/u14" },
  { id: "u15", kind: "tp", href: "/talentpools/u15" },
  { id: "u16", kind: "tp", href: "/talentpools/u16" },
  { id: "u18", kind: "nt", href: "/national-teams/u18m" },
  { id: "u20", kind: "nt", href: "/national-teams/u20" },
]

const LOOK: Record<Kind, { line: string; label: string; bg: string }> = {
  tp: { line: BRAND, label: BRAND, bg: "rgba(200,16,46,0.06)" },
  nt: { line: "#16181C", label: "#16181C", bg: "#F6F4F3" },
}

export function PathwaySteps({ c }: { c: Copy }): JSX.Element {
  return (
    <section className="dce-reveal" style={{ padding: "128px 40px 120px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "24px 48px", marginBottom: 48, padding: "0 36px" }}>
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

        {/* The climb: each group sits a step higher than the one before. */}
        <ol className="dce-climb" style={{ listStyle: "none", margin: 0, padding: "0 36px", display: "flex", alignItems: "flex-end", gap: 8 }}>
          {GROUPS.map((g, i) => {
            const look = LOOK[g.kind]
            const rise = i / (GROUPS.length - 1)
            return (
              <li
                key={g.id}
                className="dce-climb-step"
                style={{
                  flex: "1 1 0",
                  minWidth: 0,
                  minHeight: Math.round(250 + rise * 190),
                  boxSizing: "border-box",
                  padding: "22px 22px 28px",
                  borderTop: `3px solid ${look.line}`,
                  background: look.bg,
                }}
              >
                <span style={{ display: "block", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: look.label }}>
                  {c[`grp_${g.id}_focus`]}
                </span>
                <Link href={g.href} style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10, fontFamily: HEAD, fontWeight: 600, fontSize: 24, letterSpacing: "-0.02em", lineHeight: 1.1, textDecoration: "none" }}>
                  {c[`grp_${g.id}_name`]}
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr" style={{ flex: "none" }}><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke={BRAND} strokeWidth="1.6" /></svg>
                </Link>
                <p style={{ margin: "12px 0 0", fontSize: 15, lineHeight: 1.55, color: "#5A606B" }}>{c[`grp_${g.id}_text`]}</p>
              </li>
            )
          })}
        </ol>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 48px", margin: "32px 36px 0", paddingTop: 24, borderTop: "1px solid #E5E6E9", fontSize: 15, lineHeight: 1.55, color: "#3E434B" }}>
          <p style={{ flex: "1 1 420px", margin: 0 }}>{c.grp_join}</p>
          <p style={{ flex: "1 1 420px", margin: 0 }}>
            {c.grp_girls}{" "}
            <Link href="/talentpools/girls" style={{ fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap" }}>
              {c.grp_girls_link} <span aria-hidden="true" style={{ color: BRAND }}>→</span>
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
