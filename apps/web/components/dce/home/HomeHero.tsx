import Link from "@/components/dce/LocaleLink"
import type { JSX } from "react"

export interface NextUp {
  title: string
  when: string
  venue?: string
}

export function HomeHero({
  videoUrl,
  nextUp,
}: {
  videoUrl?: string | null
  nextUp?: NextUp | null
}): JSX.Element {
  return (
<section style={{ position: "relative", height: "760px", background: "#3A3F47", overflow: "hidden" }}>
{videoUrl ? (<video src={videoUrl} autoPlay muted loop playsInline aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />) : null}
<div style={{ position: "absolute", inset: "0", background: "linear-gradient(to top, rgba(18,19,22,0.92) 0%, rgba(18,19,22,0.3) 60%, rgba(18,19,22,0.12) 100%)" }}></div>
<svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: "0" }}>
<defs>
<pattern id="heroDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.6" fill="#FFFFFF" /></pattern>
<linearGradient id="heroDotsFade" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="0.7" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
<mask id="heroDotsMask"><rect width="100%" height="100%" fill="url(#heroDotsFade)" /></mask>
</defs>
<rect width="100%" height="100%" fill="url(#heroDots)" opacity="0.28" mask="url(#heroDotsMask)" />
</svg>
<div style={{ position: "absolute", inset: "auto 0 0 0", padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", paddingBottom: "136px", display: "flex", flexWrap: "wrap", alignItems: "flex-end" }}>
<div className="dce-hero-in" style={{ flex: "2 1 600px", padding: "0 36px", display: "flex", flexDirection: "column", gap: "24px", boxSizing: "border-box" }}>
<span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#FFFFFF" }}><span aria-hidden="true" style={{ width: "8px", height: "8px", background: "#C8102E" }}></span>Belgian Ice Hockey · Youth Development</span>
<h1 className="dce-h1" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "84px", lineHeight: "0.96", letterSpacing: "-0.04em", color: "#FFFFFF", maxWidth: "820px" }}>Every year players grow. We keep them in the game.</h1>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#E2E4E8", maxWidth: "560px" }}>The federation&apos;s centre for youth development: one pathway from your club to the Talent Pool and the U18 and U20 national teams.</p>
</div>
{nextUp ? (
<div className="dce-hero-in-2" style={{ flex: "1 1 300px", padding: "4px 36px", borderLeft: "1px solid rgba(255,255,255,0.25)", display: "flex", flexDirection: "column", gap: "10px", boxSizing: "border-box" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}>Next up</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em", color: "#FFFFFF" }}>{nextUp.title}</span>
<span style={{ fontSize: "15px", lineHeight: "1.5", color: "#C9CCD1" }}>{nextUp.when}{nextUp.venue ? (<><br />{nextUp.venue}</>) : null}</span>
<Link href="/calendar" style={{ marginTop: "6px", fontSize: "15px", fontWeight: 600, color: "#FFFFFF", textDecoration: "none" }}>Full calendar →</Link>
</div>
) : null}
</div>
</div>
</section>


  )
}
