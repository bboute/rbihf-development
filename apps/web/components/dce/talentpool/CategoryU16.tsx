import type { JSX } from "react"
import type { Copy } from "@/lib/copy"
import Link from "@/components/dce/LocaleLink"
import type { CalendarEntry } from "@/lib/calendar"
import { CalendarSection } from "@/components/dce/shared/CalendarSection"
import { Countdown } from "@/components/dce/shared/Countdown"
import type { NextEvent } from "@/components/dce/shared/nextEvent"

/* Ported from the approved design (A+ Belgian red). Text in [brackets]
   is placeholder copy to be replaced with real content. */
export function CategoryU16({
  entries,
  next,
  c,
}: {
  entries: CalendarEntry[]
  next: NextEvent | null
  c: Copy
}): JSX.Element {
  return (
    <main data-pagefind-body className="dce-page" style={{ background: "#FFFFFF" }}>
<section style={{ position: "relative", background: "#16181C", color: "#FFFFFF", overflow: "hidden" }}>
<div style={{ position: "absolute", inset: "0", background: "#3A3F47" }}></div>

<div style={{ position: "absolute", inset: "0", background: "linear-gradient(to top, rgba(18,19,22,0.94) 0%, rgba(18,19,22,0.55) 60%, rgba(18,19,22,0.35) 100%)" }}></div>
<svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: "0" }}>
<defs>
<pattern id="catDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.6" fill="#FFFFFF" /></pattern>
<linearGradient id="catDotsFade" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="0.7" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
<mask id="catDotsMask"><rect width="100%" height="100%" fill="url(#catDotsFade)" /></mask>
</defs>
<rect width="100%" height="100%" fill="url(#catDots)" opacity="0.28" mask="url(#catDotsMask)" />
</svg>
<div style={{ position: "relative", padding: "0 40px" }}>
<div className="dce-hero-in" style={{ maxWidth: "1280px", margin: "0 auto", padding: "96px 0 168px", display: "flex", flexWrap: "wrap", alignItems: "flex-end" }}>
<div style={{ flex: "2 1 600px", padding: "0 36px", display: "flex", flexDirection: "column", gap: "22px", boxSizing: "border-box" }}>
<nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "#C9CCD1" }}><Link href="/" style={{ color: "#C9CCD1", textDecoration: "none" }}>{c.t001}</Link> <span aria-hidden="true">/</span> <Link href="/talent-pool" style={{ color: "#C9CCD1", textDecoration: "none" }}>{c.t002}</Link> <span aria-hidden="true">/</span>{" "}{c.t003}</nav>
<h1 className="dce-h1" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "88px", lineHeight: "0.95", letterSpacing: "-0.04em" }}>{c.t004}</h1>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#E2E4E8", maxWidth: "560px" }}>{c.t005}</p>
</div>
<div style={{ flex: "1 1 300px", padding: "4px 36px", borderLeft: "1px solid rgba(255,255,255,0.25)", display: "flex", flexDirection: "column", gap: "8px", boxSizing: "border-box" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}>{c.t006}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.03em", lineHeight: "1" }}>{c.t007}</span>
<Link href="/pathway" style={{ marginTop: "8px", fontSize: "15px", fontWeight: 600, color: "#FFFFFF", textDecoration: "none" }}>{c.t008}</Link>
</div>
</div>
</div>
</section>


<section aria-label="Key information" style={{ position: "relative", marginTop: "-72px", padding: "0 40px" }}>
<div className="dce-panel-in" style={{ maxWidth: "1280px", margin: "0 auto", background: "#FFFFFF", boxShadow: "0 24px 48px rgba(18,19,22,0.10)", display: "flex", flexWrap: "wrap" }}>
<div style={{ flex: "1 1 300px", padding: "32px 36px", borderRight: "1px solid #E5E6E9", display: "flex", flexDirection: "column", gap: "6px", boxSizing: "border-box" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C8102E" }}>{c.t009}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "26px", letterSpacing: "-0.02em", lineHeight: "1.1", marginTop: "4px" }}>{next?.date ?? "To be announced"}</span>
<span style={{ fontSize: "16px", fontWeight: 600 }}>{next ? next.line : "New dates follow soon"}</span>
<span style={{ fontSize: "15px", color: "#5A606B" }}>{next?.venue ?? ""}</span>
<a href="#u15-calendar" style={{ marginTop: "auto", paddingTop: "10px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#C8102E", textDecoration: "none" }}>{c.t010}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></a>
</div>
<div style={{ flex: "1 1 300px", padding: "32px 36px", borderRight: "1px solid #E5E6E9", display: "flex", flexDirection: "column", gap: "6px", boxSizing: "border-box" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A606B" }}>{c.t011}</span>
<ul style={{ listStyle: "none", margin: "8px 0 0", padding: "0", display: "flex", flexDirection: "column", gap: "10px" }}><li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.45", color: "#3E434B" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink: 0, marginTop: "3px" }}><path d="M3 8.5l3 3 7-7" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg><span>{c.t012}</span></li><li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.45", color: "#3E434B" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink: 0, marginTop: "3px" }}><path d="M3 8.5l3 3 7-7" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg><span>{c.t013}</span></li><li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.45", color: "#3E434B" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink: 0, marginTop: "3px" }}><path d="M3 8.5l3 3 7-7" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg><span>{c.t014}</span></li></ul>
<Link href="/talent-pool#practical" style={{ marginTop: "auto", paddingTop: "10px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#16181C", textDecoration: "none" }}>{c.t015}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#16181C" strokeWidth="1.6" /></svg></Link>
</div>
<div style={{ flex: "1 1 300px", padding: "32px 36px", display: "flex", alignItems: "center", gap: "18px", boxSizing: "border-box" }}>
<span aria-hidden="true" style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#E5E6E9", flexShrink: 0 }}></span>
<span style={{ display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A606B" }}>{c.t016}</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px" }}>{c.t017}</span><Link href="/contact" style={{ fontSize: "14px", fontWeight: 600, color: "#C8102E", textDecoration: "none" }}>{c.t018}</Link></span>
</div>
</div>
</section>


<section aria-labelledby="u15-season" style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 0 0", boxSizing: "border-box" }}>
<div style={{ position: "relative", aspectRatio: "1280 / 520", background: "#3A3F47", overflow: "hidden" }}>

</div>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "0 64px", padding: "0 36px" }}>
<div style={{ position: "relative", flex: "1 1 560px", maxWidth: "680px", marginTop: "-168px", background: "#FFFFFF", padding: "48px 48px 44px", boxSizing: "border-box", boxShadow: "0 24px 48px rgba(18,19,22,0.10)", display: "flex", flexDirection: "column", gap: "20px" }}>
<h2 className="dce-h2" id="u15-season" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>{c.t019}</h2>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#3E434B" }}>{c.t020}</p>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#3E434B" }}>{c.t021}</p>
</div>
<div style={{ flex: "1 1 300px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 32px", paddingTop: "40px" }}><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "24px 0", borderTop: "1px solid #D8DADE" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "52px", letterSpacing: "-0.04em", lineHeight: "1" }}>[8]</span><span style={{ fontSize: "15px", fontWeight: 600, color: "#16181C" }}>{c.t022}</span><span style={{ fontSize: "14px", color: "#5A606B" }}>{c.t023}</span></div><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "24px 0", borderTop: "1px solid #D8DADE" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "52px", letterSpacing: "-0.04em", lineHeight: "1" }}>[1]</span><span style={{ fontSize: "15px", fontWeight: 600, color: "#16181C" }}>{c.t024}</span><span style={{ fontSize: "14px", color: "#5A606B" }}>{c.t025}</span></div><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "24px 0", borderTop: "1px solid #D8DADE" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "52px", letterSpacing: "-0.04em", lineHeight: "1" }}>{c.t026}</span><span style={{ fontSize: "15px", fontWeight: 600, color: "#16181C" }}>{c.t027}</span><span style={{ fontSize: "14px", color: "#5A606B" }}>{c.t028}</span></div><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "24px 0", borderTop: "1px solid #D8DADE" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "52px", letterSpacing: "-0.04em", lineHeight: "1" }}>[2]</span><span style={{ fontSize: "15px", fontWeight: 600, color: "#16181C" }}>{c.t029}</span><span style={{ fontSize: "14px", color: "#5A606B" }}>{c.t030}</span></div></div>
</div>
</div>
</section>




<section aria-labelledby="u15-look" style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 36px 0", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "flex-start" }}>
<div style={{ flex: "1 1 320px", maxWidth: "400px", position: "sticky", top: "32px", display: "flex", flexDirection: "column", gap: "20px" }}>
<h2 className="dce-h2" id="u15-look" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>{c.t031}</h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3E434B" }}>{c.t032}</p>
</div>
<div style={{ flex: "2 1 600px", borderTop: "2px solid #16181C" }}>
<div style={{ display: "flex", gap: "32px", padding: "14px 0", borderBottom: "1px solid #D8DADE", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B" }}><span style={{ flex: "0 0 200px" }}></span><span style={{ flex: "1 1 0" }}>{c.t033}</span><span style={{ flex: "1 1 0" }}>{c.t034}</span></div>

<div style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "32px 0", borderBottom: "1px solid #D8DADE" }}>
<span style={{ flex: "0 0 200px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "28px", letterSpacing: "-0.025em", lineHeight: "1.1" }}>{c.t035}</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#16181C" }}>{c.t036}</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>{c.t037}</span>
</div>

<div style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "32px 0", borderBottom: "1px solid #D8DADE" }}>
<span style={{ flex: "0 0 200px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "28px", letterSpacing: "-0.025em", lineHeight: "1.1" }}>{c.t038}</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#16181C" }}>{c.t039}</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>{c.t040}</span>
</div>

<div style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "32px 0", borderBottom: "1px solid #D8DADE" }}>
<span style={{ flex: "0 0 200px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "28px", letterSpacing: "-0.025em", lineHeight: "1.1" }}>{c.t041}</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#16181C" }}>{c.t042}</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>{c.t043}</span>
</div>

<div style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "32px 0", borderBottom: "1px solid #D8DADE" }}>
<span style={{ flex: "0 0 200px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "28px", letterSpacing: "-0.025em", lineHeight: "1.1" }}>{c.t044}</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#16181C" }}>{c.t045}</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>{c.t046}</span>
</div>

</div>
</div>
</section>


<section style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 36px 0", boxSizing: "border-box" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "16px 48px", alignItems: "flex-end", marginBottom: "48px" }}>
<h2 className="dce-h2" style={{ margin: "0", flex: "1 1 560px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>{c.t047}</h2>
<p style={{ margin: "0", flex: "0 1 380px", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>{c.t048}</p>
</div>
<ol style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", gap: "6px", overflowX: "auto" }}>

<li style={{ flex: "1 1 0", minWidth: "170px", minHeight: "168px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "8px", padding: "24px 40px 24px 44px", boxSizing: "border-box", background: "#F1F2F3", color: "#8C919A", clipPath: "polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%)", paddingLeft: "32px" }}>
<span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.04em", opacity: 0.8 }}>2024–25</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.03em", lineHeight: "1" }}>{c.t049}</span>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.85 }}>{c.t050}</span>
</li>

<li style={{ flex: "1 1 0", minWidth: "170px", minHeight: "168px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "8px", padding: "24px 40px 24px 44px", boxSizing: "border-box", background: "#F1F2F3", color: "#8C919A", clipPath: "polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%, 22px 50%)" }}>
<span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.04em", opacity: 0.8 }}>2025–26</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.03em", lineHeight: "1" }}>{c.t051}</span>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.85 }}>{c.t052}</span>
</li>

<li style={{ flex: "1 1 0", minWidth: "170px", minHeight: "168px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "8px", padding: "24px 40px 24px 44px", boxSizing: "border-box", background: "#C8102E", color: "#FFFFFF", clipPath: "polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%, 22px 50%)" }}>
<span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.04em", opacity: 0.8 }}>2026–27</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.03em", lineHeight: "1" }}>{c.t053}</span>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.85 }}>{c.t054}</span>
</li>

<li style={{ flex: "1 1 0", minWidth: "170px", minHeight: "168px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "8px", padding: "24px 40px 24px 44px", boxSizing: "border-box", background: "#16181C", color: "#FFFFFF", clipPath: "polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%, 22px 50%)" }}>
<span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.04em", opacity: 0.8 }}>2027–28</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.03em", lineHeight: "1" }}>{c.t055}</span>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.85 }}>{c.t056}</span>
</li>

<li style={{ flex: "1 1 0", minWidth: "170px", minHeight: "168px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "8px", padding: "24px 40px 24px 44px", boxSizing: "border-box", background: "#16181C", color: "#FFFFFF", clipPath: "polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%, 22px 50%)" }}>
<span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.04em", opacity: 0.8 }}>2029–30</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.03em", lineHeight: "1" }}>{c.t057}</span>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.85 }}>{c.t058}</span>
</li>

</ol>
<div style={{ display: "flex", flexWrap: "wrap", gap: "40px", marginTop: "48px" }}>
<div style={{ flex: "1 1 380px", display: "flex", flexDirection: "column", gap: "8px", paddingTop: "24px", borderTop: "2px solid #16181C" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C8102E" }}>{c.t059}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t060}</span>
<span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>{c.t061}</span>
</div>
<div style={{ flex: "1 1 380px", display: "flex", flexDirection: "column", gap: "8px", paddingTop: "24px", borderTop: "1px solid #D8DADE" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A606B" }}>{c.t062}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t063}</span>
<span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>{c.t064}{" "}<Link href="/talent-pool#selection" style={{ fontWeight: 600, color: "#16181C" }}>{c.t065}</Link></span>
</div>
</div>
</div>
</section>


<section aria-labelledby="u15-hl" style={{ marginTop: "128px", position: "relative", overflow: "hidden", background: "#16181C", color: "#FFFFFF", padding: "0 40px" }}>
<div aria-hidden="true" style={{ position: "absolute", top: "0", right: "0", bottom: "0", width: "46%", background: "#2A2E34" }}></div>
<div aria-hidden="true" style={{ position: "absolute", top: "0", right: "0", bottom: "0", width: "46%", background: "linear-gradient(to right, #16181C 0%, rgba(22,24,28,0.6) 40%, rgba(22,24,28,0.2) 100%)" }}></div>
<svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: "0" }}>
<defs>
<pattern id="u15hDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.6" fill="#FFFFFF" /></pattern>
<linearGradient id="u15hFade" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="0.7" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
<mask id="u15hMask"><rect width="100%" height="100%" fill="url(#u15hFade)" /></mask>
</defs>
<rect width="100%" height="100%" fill="url(#u15hDots)" opacity="0.28" mask="url(#u15hMask)" />
</svg>
<div className="dce-reveal" style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "112px 36px 96px", boxSizing: "border-box" }}>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "40px 64px" }}>
<div style={{ flex: "2 1 560px", display: "flex", flexDirection: "column", gap: "18px" }}>
<span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}><span aria-hidden="true" style={{ width: "8px", height: "8px", background: "#C8102E" }}></span>{c.t066}</span>
<h2 className="dce-h2" id="u15-hl" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "72px", letterSpacing: "-0.04em", lineHeight: "0.95", maxWidth: "760px" }}>{c.t067}</h2>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#C9CCD1", maxWidth: "560px" }}>{c.t068}</p>
</div>
<div style={{ flex: "0 0 auto", display: "flex", alignItems: "baseline", gap: "14px", paddingLeft: "32px", borderLeft: "2px solid #C8102E" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "120px", letterSpacing: "-0.05em", lineHeight: "0.85" }}><Countdown to="2027-05-14T00:00:00" /></span>
<span style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C9CCD1", lineHeight: "1.4" }}>{c.t069}<br />{c.t070}</span>
</div>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", marginTop: "56px" }}><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 24px 20px 0", borderTop: "1px solid rgba(255,255,255,0.18)" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>{c.t071}</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em", lineHeight: "1.25" }}>{c.t072}</span></div><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 24px 20px 0", borderTop: "1px solid rgba(255,255,255,0.18)" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>{c.t073}</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em", lineHeight: "1.25" }}>{c.t074}</span></div><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 24px 20px 0", borderTop: "1px solid rgba(255,255,255,0.18)" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>{c.t075}</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em", lineHeight: "1.25" }}>{c.t076}</span></div><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 24px 20px 0", borderTop: "1px solid rgba(255,255,255,0.18)" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>{c.t077}</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em", lineHeight: "1.25" }}>{c.t078}</span></div></div>
<ol style={{ listStyle: "none", margin: "32px 0 0", padding: "0", display: "flex", flexWrap: "wrap", gap: "2px" }}><li style={{ flex: "1 1 180px", minHeight: "196px", display: "flex", flexDirection: "column", gap: "14px", padding: "22px 22px 20px", background: "#C8102E", boxSizing: "border-box" }}>
<span style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#FFFFFF" }}><span>{c.t079}</span><span style={{ color: "rgba(255,255,255,0.85)" }}>{c.t080}</span></span>
<span style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "2px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1" }}><span>{c.t081}</span><span style={{ color: "rgba(255,255,255,0.85)", fontSize: "15px", fontWeight: 500, letterSpacing: "0", padding: "4px 0" }}>{c.t082}</span><span>{c.t083}</span></span>
<span style={{ fontSize: "14px", color: "rgba(255,255,255,0.85)" }}>{c.t084}</span>
</li><li style={{ flex: "1 1 180px", minHeight: "196px", display: "flex", flexDirection: "column", gap: "14px", padding: "22px 22px 20px", background: "#1E2126", boxSizing: "border-box" }}>
<span style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#8C919A" }}><span>{c.t085}</span><span style={{ color: "#8C919A" }}>{c.t086}</span></span>
<span style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "2px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1" }}><span>{c.t087}</span><span style={{ color: "#8C919A", fontSize: "15px", fontWeight: 500, letterSpacing: "0", padding: "4px 0" }}>{c.t088}</span><span>{c.t089}</span></span>
<span style={{ fontSize: "14px", color: "#8C919A" }}>{c.t090}</span>
</li><li style={{ flex: "1 1 180px", minHeight: "196px", display: "flex", flexDirection: "column", gap: "14px", padding: "22px 22px 20px", background: "#1E2126", boxSizing: "border-box" }}>
<span style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#8C919A" }}><span>{c.t091}</span><span style={{ color: "#8C919A" }}>{c.t092}</span></span>
<span style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "2px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1" }}><span>{c.t093}</span><span style={{ color: "#8C919A", fontSize: "15px", fontWeight: 500, letterSpacing: "0", padding: "4px 0" }}>{c.t094}</span><span>{c.t095}</span></span>
<span style={{ fontSize: "14px", color: "#8C919A" }}>{c.t096}</span>
</li><li style={{ flex: "1 1 180px", minHeight: "196px", display: "flex", flexDirection: "column", gap: "14px", padding: "22px 22px 20px", background: "#1E2126", boxSizing: "border-box" }}>
<span style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#8C919A" }}><span>{c.t097}</span><span style={{ color: "#8C919A" }}>{c.t098}</span></span>
<span style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "2px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1" }}><span>{c.t099}</span><span style={{ color: "#8C919A", fontSize: "15px", fontWeight: 500, letterSpacing: "0", padding: "4px 0" }}>{c.t100}</span><span>{c.t101}</span></span>
<span style={{ fontSize: "14px", color: "#8C919A" }}>{c.t102}</span>
</li></ol>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 32px", marginTop: "28px" }}><a href="#" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#FFFFFF", textDecoration: "none" }}>{c.t103}{" "}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></a><a href="#" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#FFFFFF", textDecoration: "none" }}>{c.t104}{" "}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></a><span style={{ marginLeft: "auto", fontSize: "14px", color: "#8C919A" }}>{c.t105}</span></div>
</div>
</section>


<CalendarSection id="u15-calendar" title={'U16 calendar'} subscribeLabel={'Subscribe to U16'} entries={entries} note={'Invitations and practical details are sent to selected players by email.'} />
<section style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 0 0", boxSizing: "border-box" }}>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "16px 48px", margin: "0 36px 48px" }}>
<h2 className="dce-h2" style={{ margin: "0 auto 0 0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1" }}>{c.t106}</h2>
<p style={{ margin: "0", flex: "0 1 420px", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>{c.t107}</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", rowGap: "48px" }}>

<div style={{ flex: "1 1 300px", padding: "0 36px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<div style={{ aspectRatio: "4 / 5", background: "#E5E6E9", position: "relative" }}></div>
<span style={{ marginTop: "22px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t108}</span>
<span style={{ marginTop: "6px", fontSize: "15px", color: "#5A606B" }}>{c.t109}</span>
<span style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>{c.t110}</span>
</div>

<div style={{ flex: "1 1 300px", padding: "0 36px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<div style={{ aspectRatio: "4 / 5", background: "#E5E6E9", position: "relative" }}></div>
<span style={{ marginTop: "22px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t111}</span>
<span style={{ marginTop: "6px", fontSize: "15px", color: "#5A606B" }}>{c.t112}</span>
<span style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>{c.t113}</span>
</div>

<div style={{ flex: "1 1 300px", padding: "0 36px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<div style={{ aspectRatio: "4 / 5", background: "#E5E6E9", position: "relative" }}></div>
<span style={{ marginTop: "22px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t114}</span>
<span style={{ marginTop: "6px", fontSize: "15px", color: "#5A606B" }}>{c.t115}</span>
<span style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>{c.t116}</span>
</div>

</div>
</div>
</section>


<section style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "144px 36px 144px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "56px" }}>
<div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "20px", alignSelf: "flex-start" }}>
<h2 className="dce-h2" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>{c.t117}</h2>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>{c.t118}</p>
<Link href="/contact" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "48px", padding: "0 22px", border: "1px solid #16181C", borderRadius: "2px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>{c.t119}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#16181C" strokeWidth="1.6" /></svg></Link>
</div>
<div style={{ flex: "1.6 1 560px", borderTop: "2px solid #16181C" }}>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t120}<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>{c.t121}</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t122}<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>{c.t123}</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t124}<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>{c.t125}</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t126}<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>{c.t127}</p></details>

</div>
</div>
</section>


    </main>
  )
}
