import Link from "@/components/dce/LocaleLink"
import type { JSX } from "react"
import type { Copy } from "@/lib/copy"

export function ProgramsPanel({ c }: { c: Copy }): JSX.Element {
  return (
<section aria-label="Programs" className="dce-panel-in" style={{ position: "relative", marginTop: "-64px", padding: "0 40px" }}>
<div className="dce-panel-in" style={{ maxWidth: "1280px", margin: "0 auto", background: "#FFFFFF", boxShadow: "0 24px 48px rgba(18,19,22,0.10)", display: "flex", flexWrap: "wrap" }}>

<div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "14px", padding: "36px 36px 32px", borderRight: "1px solid #E5E6E9" }}>
<Link href="/talent-pool" style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em", textDecoration: "none" }}>{c.p001}</Link>
<span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A606B" }}>{c.p002}</span>
<nav aria-label="Talent Pool categories" style={{ display: "flex", flexDirection: "column", marginTop: "6px", borderBottom: "1px solid #EDEEF0" }}>

<Link href="/talentpools/u14" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: "46px", borderTop: "1px solid #EDEEF0", fontSize: "15px", fontWeight: 500, textDecoration: "none" }}>{c.p003}<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#8C919A" strokeWidth="1.6" /></svg></Link>

<Link href="/talentpools/u15" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: "46px", borderTop: "1px solid #EDEEF0", fontSize: "15px", fontWeight: 500, textDecoration: "none" }}>{c.p004}<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#8C919A" strokeWidth="1.6" /></svg></Link>

<Link href="/talentpools/u16" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: "46px", borderTop: "1px solid #EDEEF0", fontSize: "15px", fontWeight: 500, textDecoration: "none" }}>{c.p005}<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#8C919A" strokeWidth="1.6" /></svg></Link>

<Link href="/talentpools/girls" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: "46px", borderTop: "1px solid #EDEEF0", fontSize: "15px", fontWeight: 500, textDecoration: "none" }}>{c.p006}<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#8C919A" strokeWidth="1.6" /></svg></Link>

</nav>
<Link href="/talent-pool" style={{ alignSelf: "flex-start", marginTop: "auto", paddingTop: "14px", fontSize: "15px", fontWeight: 600, color: "#C8102E", textDecoration: "none" }}>{c.p007}</Link>
</div>

<div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "14px", padding: "36px 36px 32px", borderRight: "1px solid #E5E6E9" }}>
<Link href="/national-teams" style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em", textDecoration: "none" }}>{c.p008}</Link>
<span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A606B" }}>{c.p009}</span>
<nav aria-label="National Teams categories" style={{ display: "flex", flexDirection: "column", marginTop: "6px", borderBottom: "1px solid #EDEEF0" }}>

<Link href="/national-teams/u18m" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: "46px", borderTop: "1px solid #EDEEF0", fontSize: "15px", fontWeight: 500, textDecoration: "none" }}>{c.p010}<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#8C919A" strokeWidth="1.6" /></svg></Link>

<Link href="/national-teams/u18w" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: "46px", borderTop: "1px solid #EDEEF0", fontSize: "15px", fontWeight: 500, textDecoration: "none" }}>{c.p011}<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#8C919A" strokeWidth="1.6" /></svg></Link>

<Link href="/national-teams/u20" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: "46px", borderTop: "1px solid #EDEEF0", fontSize: "15px", fontWeight: 500, textDecoration: "none" }}>{c.p012}<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#8C919A" strokeWidth="1.6" /></svg></Link>

</nav>
<Link href="/national-teams" style={{ alignSelf: "flex-start", marginTop: "auto", paddingTop: "14px", fontSize: "15px", fontWeight: 600, color: "#C8102E", textDecoration: "none" }}>{c.p013}</Link>
</div>

<div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "14px", padding: "36px 36px 32px" }}>
<Link href="/goalies" style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em", textDecoration: "none" }}>{c.p014}</Link>
<span style={{ fontSize: "15px", lineHeight: "1.5", color: "#5A606B" }}>{c.p015}</span>
<nav aria-label="Goalie Development categories" style={{ display: "flex", flexDirection: "column", marginTop: "6px", borderBottom: "1px solid #EDEEF0" }}>

<Link href="/goalies#practices" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: "46px", borderTop: "1px solid #EDEEF0", fontSize: "15px", fontWeight: 500, textDecoration: "none" }}>{c.p016}<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#8C919A" strokeWidth="1.6" /></svg></Link>

<Link href="/goalies#camp" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: "46px", borderTop: "1px solid #EDEEF0", fontSize: "15px", fontWeight: 500, textDecoration: "none" }}>{c.p017}<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#8C919A" strokeWidth="1.6" /></svg></Link>

<Link href="/goalies#join" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: "46px", borderTop: "1px solid #EDEEF0", fontSize: "15px", fontWeight: 500, textDecoration: "none" }}>{c.p018}<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#8C919A" strokeWidth="1.6" /></svg></Link>

</nav>
<Link href="/goalies" style={{ alignSelf: "flex-start", marginTop: "auto", paddingTop: "14px", fontSize: "15px", fontWeight: 600, color: "#C8102E", textDecoration: "none" }}>{c.p019}</Link>
</div>

</div>
</section>


  )
}
