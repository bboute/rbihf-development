import Link from "@/components/dce/LocaleLink"
import type { JSX } from "react"
import type { Copy } from "@/lib/copy"

export function Philosophy({ c }: { c: Copy }): JSX.Element {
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
<span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}><span aria-hidden="true" style={{ width: "8px", height: "8px", background: "#C8102E" }}></span>{c.f001}</span>
<p style={{ margin: "28px 0 0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "48px", lineHeight: "1.1", letterSpacing: "-0.03em", maxWidth: "1000px" }}>{c.f002}</p>
<div style={{ display: "flex", flexWrap: "wrap", marginTop: "72px", borderTop: "1px solid rgba(255,255,255,0.2)" }}>

<div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px 48px 0 0", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.f003}</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>{c.f004}</span>
</div>

<div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px 48px 0 0", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.f005}</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>{c.f006}</span>
</div>

<div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px 48px 0 0", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.f007}</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>{c.f008}</span>
</div>

</div>
<Link href="/pathway" style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "48px", color: "#FFFFFF", fontWeight: 600, fontSize: "15px", textDecoration: "none" }}>{c.f009}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
</section>


  )
}
