import type { JSX } from "react"
import type { Copy } from "@/lib/copy"
import Link from "@/components/dce/LocaleLink"
import type { CalendarEntry } from "@/lib/calendar"
import { CalendarSection } from "@/components/dce/shared/CalendarSection"
import { Countdown } from "@/components/dce/shared/Countdown"

/* Ported from the approved design (A+ Belgian red). Text in [brackets]
   is placeholder copy to be replaced with real content. */
export function GoaliePage({
  entries,
  c,
}: {
  entries: CalendarEntry[]
  c: Copy
}): JSX.Element {
  return (
    <main data-pagefind-body className="dce-page" style={{ background: "#FFFFFF" }}>
<section style={{ position: "relative", background: "#16181C", color: "#FFFFFF", overflow: "hidden" }}>
<div style={{ position: "absolute", inset: "0", background: "#2A2E34" }}></div>

<div style={{ position: "absolute", inset: "0", background: "linear-gradient(to top, rgba(18,19,22,0.94) 0%, rgba(18,19,22,0.55) 60%, rgba(18,19,22,0.35) 100%)" }}></div>
<svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: "0" }}>
<defs>
<pattern id="ghDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.6" fill="#FFFFFF" /></pattern>
<linearGradient id="ghFade" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="0.7" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
<mask id="ghMask"><rect width="100%" height="100%" fill="url(#ghFade)" /></mask>
</defs>
<rect width="100%" height="100%" fill="url(#ghDots)" opacity="0.28" mask="url(#ghMask)" />
</svg>
<div style={{ position: "relative", padding: "0 40px" }}>
<div className="dce-hero-in" style={{ maxWidth: "1280px", margin: "0 auto", padding: "96px 0 200px", display: "flex", flexWrap: "wrap", alignItems: "flex-end" }}>
<div style={{ flex: "2 1 600px", padding: "0 36px", display: "flex", flexDirection: "column", gap: "22px", boxSizing: "border-box" }}>
<nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "#C9CCD1" }}><Link href="/" style={{ color: "#C9CCD1", textDecoration: "none" }}>{c.t001}</Link> <span aria-hidden="true">/</span> <span style={{ color: "#FFFFFF" }}>{c.t002}</span></nav>
<h1 className="dce-h1" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "88px", lineHeight: "0.95", letterSpacing: "-0.04em" }}>{c.t003}</h1>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#E2E4E8", maxWidth: "600px" }}>{c.t004}</p>
</div>
<div style={{ flex: "1 1 300px", padding: "4px 36px", borderLeft: "1px solid rgba(255,255,255,0.25)", display: "flex", flexDirection: "column", gap: "8px", boxSizing: "border-box" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}>{c.t005}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.03em", lineHeight: "1" }}>{c.t006}</span>
<span style={{ fontSize: "15px", color: "#C9CCD1" }}>{c.t007}</span>
</div>
</div>
</div>
</section>
<section aria-label="What we offer" style={{ position: "relative", marginTop: "-136px", padding: "0 40px" }}>
<div className="dce-panel-in" style={{ maxWidth: "1280px", margin: "0 auto", background: "#FFFFFF", boxShadow: "0 24px 48px rgba(18,19,22,0.10)", padding: "48px 0 44px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", rowGap: "40px" }}><div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "12px", padding: "0 36px", boxSizing: "border-box" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C8102E" }}>{c.t008}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "32px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>{c.t009}</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#3E434B" }}>{c.t010}</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>{c.t011}</span>
<a href="#goalie-calendar" style={{ marginTop: "auto", paddingTop: "12px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>{c.t012}{" "}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></a>
</div><div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "12px", padding: "0 36px", boxSizing: "border-box", borderLeft: "1px solid #E5E6E9" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C8102E" }}>{c.t013}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "32px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>{c.t014}</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#3E434B" }}>{c.t015}</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>{c.t016}</span>
<a href="#goalie-calendar" style={{ marginTop: "auto", paddingTop: "12px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>{c.t017}{" "}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></a>
</div><div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "12px", padding: "0 36px", boxSizing: "border-box", borderLeft: "1px solid #E5E6E9" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C8102E" }}>{c.t018}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "32px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>{c.t019}</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#3E434B" }}>{c.t020}</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>{c.t021}</span>
<a href="#coaches" style={{ marginTop: "auto", paddingTop: "12px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>{c.t022}{" "}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></a>
</div></div>
</section>
<section aria-labelledby="why" style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 36px 0", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "40px 80px", alignItems: "flex-start" }}>
<div style={{ flex: "1 1 480px", display: "flex", flexDirection: "column", gap: "22px" }}>
<h2 className="dce-h2" id="why" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>{c.t023}</h2>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#3E434B", maxWidth: "520px" }}>{c.t024}</p>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#3E434B", maxWidth: "520px" }}>{c.t025}</p>
</div>
<div style={{ flex: "1 1 440px", borderBottom: "1px solid #D8DADE" }}><div style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderTop: "1px solid #D8DADE" }}><span style={{ flex: "0 0 120px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.04em", lineHeight: "1" }}>[1]</span><span style={{ fontSize: "16px", lineHeight: "1.55", color: "#3E434B" }}>{c.t026}</span></div><div style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderTop: "1px solid #D8DADE" }}><span style={{ flex: "0 0 120px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.04em", lineHeight: "1" }}>[40+]</span><span style={{ fontSize: "16px", lineHeight: "1.55", color: "#3E434B" }}>{c.t027}</span></div><div style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderTop: "1px solid #D8DADE" }}><span style={{ flex: "0 0 120px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.04em", lineHeight: "1" }}>[2]</span><span style={{ fontSize: "16px", lineHeight: "1.55", color: "#3E434B" }}>{c.t028}</span></div></div>
</div>
</section>
<section aria-labelledby="join" style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 36px 0", boxSizing: "border-box" }}>
<div style={{ position: "relative", padding: "56px", background: "#F6F4F3", display: "flex", flexWrap: "wrap", gap: "40px 72px" }}>
<div style={{ flex: "1 1 340px", display: "flex", flexDirection: "column", gap: "18px" }}>
<h2 className="dce-h2" id="join" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>{c.t029}</h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "400px" }}>{c.t030}</p>
<a href="https://www.rbihf.be/shop" target="_blank" rel="noreferrer" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "52px", padding: "0 26px", background: "#16181C", color: "#FFFFFF", textDecoration: "none", fontSize: "16px", fontWeight: 600 }}>{c.t031}</a>
</div>
<ol style={{ flex: "1.5 1 520px", listStyle: "none", margin: "0", padding: "0", borderTop: "2px solid #16181C" }}>
<li style={{ display: "flex", gap: "24px", padding: "24px 0", borderBottom: "1px solid #D8DADE" }}><span style={{ flex: "0 0 48px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "28px", color: "#C8102E" }}>1</span><span style={{ display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px" }}>{c.t032}</span><span style={{ fontSize: "15px", color: "#5A606B" }}>{c.t033}</span></span></li>
<li style={{ display: "flex", gap: "24px", padding: "24px 0", borderBottom: "1px solid #D8DADE" }}><span style={{ flex: "0 0 48px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "28px", color: "#C8102E" }}>2</span><span style={{ display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px" }}>{c.t034}</span><span style={{ fontSize: "15px", color: "#5A606B" }}>{c.t035}</span></span></li>
<li style={{ display: "flex", gap: "24px", padding: "24px 0", borderBottom: "1px solid #D8DADE" }}><span style={{ flex: "0 0 48px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "28px", color: "#C8102E" }}>3</span><span style={{ display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px" }}>{c.t036}</span><span style={{ fontSize: "15px", color: "#5A606B" }}>{c.t037}</span></span></li>
</ol>
</div>
</div>
</section>
<section aria-labelledby="focus" style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 36px 0", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "flex-start" }}>
<div style={{ flex: "1 1 320px", maxWidth: "400px", position: "sticky", top: "32px", display: "flex", flexDirection: "column", gap: "20px" }}>
<h2 className="dce-h2" id="focus" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>{c.t038}</h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3E434B" }}>{c.t039}</p>
</div>
<div style={{ flex: "2 1 600px", borderTop: "2px solid #16181C" }}>
<div style={{ display: "flex", gap: "32px", padding: "14px 0", borderBottom: "1px solid #D8DADE", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B" }}><span style={{ flex: "0 0 200px" }}></span><span style={{ flex: "1 1 0" }}>{c.t040}</span><span style={{ flex: "1 1 0" }}>{c.t041}</span></div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "32px 0", borderBottom: "1px solid #D8DADE" }}>
<span style={{ flex: "0 0 200px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "28px", letterSpacing: "-0.025em", lineHeight: "1.1" }}>{c.t042}</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#16181C" }}>{c.t043}</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>{c.t044}</span></div><div style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "32px 0", borderBottom: "1px solid #D8DADE" }}>
<span style={{ flex: "0 0 200px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "28px", letterSpacing: "-0.025em", lineHeight: "1.1" }}>{c.t045}</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#16181C" }}>{c.t046}</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>{c.t047}</span></div><div style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "32px 0", borderBottom: "1px solid #D8DADE" }}>
<span style={{ flex: "0 0 200px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "28px", letterSpacing: "-0.025em", lineHeight: "1.1" }}>{c.t048}</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#16181C" }}>{c.t049}</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>{c.t050}</span></div>
</div>
</div>
</section>
<section aria-labelledby="gk-hl" style={{ marginTop: "128px", position: "relative", overflow: "hidden", background: "#16181C", color: "#FFFFFF", padding: "0 40px" }}>
<div aria-hidden="true" style={{ position: "absolute", top: "0", right: "0", bottom: "0", width: "46%", background: "#2A2E34" }}></div>
<div aria-hidden="true" style={{ position: "absolute", top: "0", right: "0", bottom: "0", width: "46%", background: "linear-gradient(to right, #16181C 0%, rgba(22,24,28,0.6) 40%, rgba(22,24,28,0.2) 100%)" }}></div>
<svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: "0" }}>
<defs>
<pattern id="gkDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.6" fill="#FFFFFF" /></pattern>
<linearGradient id="gkFade" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="0.7" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
<mask id="gkMask"><rect width="100%" height="100%" fill="url(#gkFade)" /></mask>
</defs>
<rect width="100%" height="100%" fill="url(#gkDots)" opacity="0.28" mask="url(#gkMask)" />
</svg>
<div className="dce-reveal" style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "112px 36px 96px", boxSizing: "border-box" }}>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "40px 64px" }}>
<div style={{ flex: "2 1 560px", display: "flex", flexDirection: "column", gap: "18px" }}>
<span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}><span aria-hidden="true" style={{ width: "8px", height: "8px", background: "#C8102E" }}></span>{c.t051}</span>
<h2 className="dce-h2" id="gk-hl" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "72px", letterSpacing: "-0.04em", lineHeight: "0.95", maxWidth: "760px" }}>{c.t052}</h2>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#C9CCD1", maxWidth: "560px" }}>{c.t053}</p>
</div>
<div style={{ flex: "0 0 auto", display: "flex", alignItems: "baseline", gap: "14px", paddingLeft: "32px", borderLeft: "2px solid #C8102E" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "120px", letterSpacing: "-0.05em", lineHeight: "0.85" }}><Countdown to="2027-07-12T00:00:00" /></span>
<span style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C9CCD1", lineHeight: "1.4" }}>{c.t054}<br />{c.t055}</span>
</div>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", marginTop: "56px" }}><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 24px 20px 0", borderTop: "1px solid rgba(255,255,255,0.18)" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>{c.t056}</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em", lineHeight: "1.25" }}>{c.t057}</span></div><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 24px 20px 0", borderTop: "1px solid rgba(255,255,255,0.18)" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>{c.t058}</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em", lineHeight: "1.25" }}>{c.t059}</span></div><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 24px 20px 0", borderTop: "1px solid rgba(255,255,255,0.18)" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>{c.t060}</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em", lineHeight: "1.25" }}>{c.t061}</span></div><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 24px 20px 0", borderTop: "1px solid rgba(255,255,255,0.18)" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>{c.t062}</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em", lineHeight: "1.25" }}>{c.t063}</span></div></div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", marginTop: "56px" }}>
<div style={{ flex: "1.3 1 520px" }}>
<span style={{ display: "block", marginBottom: "8px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>{c.t064}</span>
<ol style={{ listStyle: "none", margin: "0", padding: "0", borderTop: "2px solid #FFFFFF" }}><li style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ flex: "0 0 64px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "18px", color: "#8C919A" }}>08:30</span><span style={{ fontSize: "16px", color: "#C9CCD1" }}>{c.t065}</span></li><li style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ flex: "0 0 64px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "18px", color: "#C8102E" }}>09:00</span><span style={{ fontSize: "16px", color: "#FFFFFF" }}>{c.t066}</span></li><li style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ flex: "0 0 64px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "18px", color: "#8C919A" }}>10:30</span><span style={{ fontSize: "16px", color: "#C9CCD1" }}>{c.t067}</span></li><li style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ flex: "0 0 64px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "18px", color: "#8C919A" }}>12:00</span><span style={{ fontSize: "16px", color: "#C9CCD1" }}>{c.t068}</span></li><li style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ flex: "0 0 64px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "18px", color: "#8C919A" }}>13:00</span><span style={{ fontSize: "16px", color: "#C9CCD1" }}>{c.t069}</span></li><li style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ flex: "0 0 64px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "18px", color: "#C8102E" }}>14:00</span><span style={{ fontSize: "16px", color: "#FFFFFF" }}>{c.t070}</span></li><li style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ flex: "0 0 64px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "18px", color: "#8C919A" }}>16:00</span><span style={{ fontSize: "16px", color: "#C9CCD1" }}>{c.t071}</span></li></ol>
</div>
<div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: "28px" }}>
<div style={{ aspectRatio: "16 / 10", background: "#2A2E34", position: "relative" }}></div>
<div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>{c.t072}</span>
<ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "10px" }}><li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.5", color: "#E2E4E8" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink: 0, marginTop: "4px" }}><path d="M3 8.5l3 3 7-7" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg><span>{c.t073}</span></li><li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.5", color: "#E2E4E8" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink: 0, marginTop: "4px" }}><path d="M3 8.5l3 3 7-7" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg><span>{c.t074}</span></li><li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.5", color: "#E2E4E8" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink: 0, marginTop: "4px" }}><path d="M3 8.5l3 3 7-7" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg><span>{c.t075}</span></li><li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.5", color: "#E2E4E8" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink: 0, marginTop: "4px" }}><path d="M3 8.5l3 3 7-7" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg><span>{c.t076}</span></li></ul>
</div>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 28px", marginTop: "4px" }}>
<a href="https://www.rbihf.be/shop" target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "52px", padding: "0 26px", background: "#FFFFFF", color: "#16181C", textDecoration: "none", fontSize: "16px", fontWeight: 600 }}>{c.t077}</a>
<a href="#" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#FFFFFF", textDecoration: "none" }}>{c.t078}{" "}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></a>
</div>
</div>
</div>
</div>

</section>
<CalendarSection id="goalie-calendar" title={'Goalie calendar'} subscribeLabel={'Subscribe'} entries={entries} note={'Practices are open to every goalie in the age group. Camp places are limited; details follow by email after you sign up.'} />
<section id="coaches" style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "144px 0 0", boxSizing: "border-box" }}>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "16px 32px", margin: "0 36px 44px" }}>
<h2 className="dce-h2" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02", marginRight: "auto" }}>{c.t079}</h2>
<p style={{ margin: "0", flex: "0 1 420px", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>{c.t080}</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", rowGap: "48px" }}>

<div style={{ flex: "1 1 300px", padding: "0 36px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<div style={{ aspectRatio: "4 / 5", background: "#E5E6E9", position: "relative" }}></div>
<span style={{ marginTop: "22px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t081}</span>
<span style={{ marginTop: "6px", fontSize: "15px", color: "#5A606B" }}>{c.t082}</span>
<span style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>{c.t083}</span>
</div>

<div style={{ flex: "1 1 300px", padding: "0 36px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<div style={{ aspectRatio: "4 / 5", background: "#E5E6E9", position: "relative" }}></div>
<span style={{ marginTop: "22px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t084}</span>
<span style={{ marginTop: "6px", fontSize: "15px", color: "#5A606B" }}>{c.t085}</span>
<span style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>{c.t086}</span>
</div>

<div style={{ flex: "1 1 300px", padding: "0 36px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<div style={{ aspectRatio: "4 / 5", background: "#E5E6E9", position: "relative" }}></div>
<span style={{ marginTop: "22px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t087}</span>
<span style={{ marginTop: "6px", fontSize: "15px", color: "#5A606B" }}>{c.t088}</span>
<span style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>{c.t089}</span>
</div>

</div>
</div>
</section>
<section style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "144px 36px 144px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "56px" }}>
<div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "20px", alignSelf: "flex-start" }}>
<h2 className="dce-h2" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>{c.t090}</h2>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>{c.t091}</p>
<Link href="/contact" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "48px", padding: "0 22px", border: "1px solid #16181C", borderRadius: "2px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>{c.t092}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#16181C" strokeWidth="1.6" /></svg></Link>
</div>
<div style={{ flex: "1.6 1 560px", borderTop: "2px solid #16181C" }}>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t093}<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>{c.t094}</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t095}<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>{c.t096}</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t097}<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>{c.t098}</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t099}<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>{c.t100}</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t101}<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>{c.t102}</p></details>

</div>
</div>
</section>
    </main>
  )
}
