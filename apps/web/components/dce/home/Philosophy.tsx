import Link from "@/components/dce/LocaleLink"
import type { JSX } from "react"

export function Philosophy(): JSX.Element {
  return (
<section style={{ position: "relative", overflow: "hidden", background: "#16181C", color: "#FFFFFF", padding: "0 40px" }}>
<svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: "0" }}>
<defs>
<pattern id="philDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.6" fill="#FFFFFF" /></pattern>
<linearGradient id="philDotsFade" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="0.65" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
<mask id="philDotsMask"><rect width="100%" height="100%" fill="url(#philDotsFade)" /></mask>
</defs>
<rect width="100%" height="100%" fill="url(#philDots)" opacity="0.22" mask="url(#philDotsMask)" />
</svg>
<div className="dce-reveal" style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "120px 36px 104px", boxSizing: "border-box" }}>
<span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}><span aria-hidden="true" style={{ width: "8px", height: "8px", background: "#C8102E" }}></span>Our philosophy</span>
<p style={{ margin: "28px 0 0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "48px", lineHeight: "1.1", letterSpacing: "-0.03em", maxWidth: "1000px" }}>We develop players and people, not results.</p>
<div style={{ display: "flex", flexWrap: "wrap", marginTop: "72px", borderTop: "1px solid rgba(255,255,255,0.2)" }}>

<div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px 48px 0 0", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>The player comes first</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>Development over results, at every age. We judge progress, not scores.</span>
</div>

<div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px 48px 0 0", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>Every season is a new chance</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>Players grow at different speeds. Missing a selection is never the end of the road.</span>
</div>

<div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px 48px 0 0", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>One pathway, together with the clubs</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>Clubs and federation work towards the same goal: more and better Belgian players.</span>
</div>

</div>
<Link href="/pathway" style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "48px", color: "#FFFFFF", fontWeight: 600, fontSize: "15px", textDecoration: "none" }}>Read our philosophy<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
</section>


  )
}
