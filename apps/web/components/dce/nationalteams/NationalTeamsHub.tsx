import type { JSX } from "react"
import type { Copy } from "@/lib/copy"
import type { NextEvent } from "@/components/dce/shared/nextEvent"
import { NO_EXTRAS, type PageExtras } from "@/lib/cms/extras"
import { PhotoSlot } from "@/components/dce/shared/PhotoSlot"
import Link from "@/components/dce/LocaleLink"
import type { CalendarEntry } from "@/lib/calendar"
import { CalendarSection } from "@/components/dce/shared/CalendarSection"

/* Ported from the approved design (A+ Belgian red). Text in [brackets]
   is placeholder copy to be replaced with real content. */
export function NationalTeamsHub({
  entries,
  next = null,
  c,
  x = NO_EXTRAS,
}: {
  entries: CalendarEntry[]
  next?: NextEvent | null
  c: Copy
  x?: PageExtras
}): JSX.Element {
  return (
    <main data-pagefind-body className="dce-page" style={{ background: "#FFFFFF" }}>
<section style={{ position: "relative", background: "#16181C", color: "#FFFFFF", overflow: "hidden" }}>
<PhotoSlot photo={x.photos.hero} style={{ position: "absolute", inset: "0", background: "#2A2E34" }} />

<div style={{ position: "absolute", inset: "0", background: "linear-gradient(to top, rgba(18,19,22,0.94) 0%, rgba(18,19,22,0.55) 60%, rgba(18,19,22,0.35) 100%)" }}></div>
<svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: "0" }}>
<defs>
<pattern id="nthDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.6" fill="#FFFFFF" /></pattern>
<linearGradient id="nthFade" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="0.7" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
<mask id="nthMask"><rect width="100%" height="100%" fill="url(#nthFade)" /></mask>
</defs>
<rect width="100%" height="100%" fill="url(#nthDots)" opacity="0.28" mask="url(#nthMask)" />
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
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "32px", letterSpacing: "-0.025em", lineHeight: "1.05" }}>{next ? next.title : c.t006}</span>
<span style={{ fontSize: "15px", color: "#C9CCD1" }}>{next ? [next.date + next.when, next.venue].filter(Boolean).join(" · ") : c.t007}</span>
</div>
</div>
</div>
</section>


<section aria-label="Teams" style={{ position: "relative", marginTop: "-136px", padding: "0 40px" }}>
<div className="dce-panel-in" style={{ maxWidth: "1280px", margin: "0 auto", background: "#FFFFFF", boxShadow: "0 24px 48px rgba(18,19,22,0.10)", padding: "48px 0 44px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", rowGap: "40px" }}>

<Link href="/national-teams/u18m" style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "14px", padding: "0 36px", boxSizing: "border-box", textDecoration: "none", color: "#16181C" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A606B" }}>{c.t008}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.035em", lineHeight: "1" }}>{c.t009}</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#3E434B" }}>{c.t010}</span>
<span style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "8px", paddingTop: "18px", borderTop: "1px solid #E5E6E9" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>{c.t011}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em" }}>{c.t012}</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>{c.t013}</span>
</span>
<span style={{ marginTop: "auto", paddingTop: "16px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600 }}>{c.t014}{" "}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</Link>

<Link href="/national-teams/u18w" style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "14px", padding: "0 36px", boxSizing: "border-box", textDecoration: "none", color: "#16181C", borderLeft: "1px solid #E5E6E9" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A606B" }}>{c.t015}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.035em", lineHeight: "1" }}>{c.t016}</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#3E434B" }}>{c.t017}</span>
<span style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "8px", paddingTop: "18px", borderTop: "1px solid #E5E6E9" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>{c.t018}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em" }}>{c.t019}</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>{c.t020}</span>
</span>
<span style={{ marginTop: "auto", paddingTop: "16px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600 }}>{c.t021}{" "}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</Link>

<Link href="/national-teams/u20" style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "14px", padding: "0 36px", boxSizing: "border-box", textDecoration: "none", color: "#16181C", borderLeft: "1px solid #E5E6E9" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A606B" }}>{c.t022}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.035em", lineHeight: "1" }}>{c.t023}</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#3E434B" }}>{c.t024}</span>
<span style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "8px", paddingTop: "18px", borderTop: "1px solid #E5E6E9" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>{c.t025}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em" }}>{c.t026}</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>{c.t027}</span>
</span>
<span style={{ marginTop: "auto", paddingTop: "16px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600 }}>{c.t028}{" "}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</Link>

</div>
</section>


<section aria-labelledby="callup" style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 36px 0", boxSizing: "border-box" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "24px 48px", alignItems: "flex-end", marginBottom: "56px" }}>
<h2 className="dce-h2" id="callup" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02", flex: "1 1 520px", maxWidth: "760px" }}>{c.t029}</h2>
<p style={{ flex: "1 1 340px", margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3E434B" }}>{c.t030}</p>
</div>
<div className="dce-reveal" style={{ display: "flex", alignItems: "center" }}>
<div style={{ flex: "0 1 360px", display: "flex", flexDirection: "column", gap: "16px" }}><div style={{ height: "120px", padding: "18px 22px", boxSizing: "border-box", background: "#FFFFFF", boxShadow: "inset 0 0 0 1px #D8DADE", display: "flex", flexDirection: "column", justifyContent: "center", gap: "4px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B" }}>{c.t031}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em", lineHeight: "1.1" }}>{c.t032}</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>{c.t033}</span>
</div><div style={{ height: "120px", padding: "18px 22px", boxSizing: "border-box", background: "#FFFFFF", boxShadow: "inset 0 0 0 2px #C8102E", display: "flex", flexDirection: "column", justifyContent: "center", gap: "4px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>{c.t034}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em", lineHeight: "1.1" }}>{c.t035}</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>{c.t036}{" "}<a href="#nt-calendar" style={{ fontWeight: 600, color: "#C8102E", textDecoration: "none" }}>{c.t037}</a></span>
</div><div style={{ height: "120px", padding: "18px 22px", boxSizing: "border-box", background: "#FFFFFF", boxShadow: "inset 0 0 0 1px #D8DADE", display: "flex", flexDirection: "column", justifyContent: "center", gap: "4px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B" }}>{c.t038}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em", lineHeight: "1.1" }}>{c.t039}</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>{c.t040}</span>
</div></div>
<svg aria-hidden="true" viewBox="0 0 160 392" preserveAspectRatio="none" style={{ flex: "1 1 100px", minWidth: "80px", height: "392px", display: "block" }}>
<path d="M0 60 C 80 60, 80 196, 152 196" fill="none" stroke="#8C919A" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
<path d="M0 332 C 80 332, 80 196, 152 196" fill="none" stroke="#8C919A" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
<path d="M0 196 L 152 196" fill="none" stroke="#C8102E" strokeWidth="2" vectorEffect="non-scaling-stroke" />
</svg>
<span aria-hidden="true" style={{ flex: "0 0 auto", width: "10px", height: "10px", marginLeft: "-6px", borderRadius: "50%", background: "#C8102E" }}></span>
<div style={{ flex: "0 1 280px", marginLeft: "12px", minHeight: "200px", padding: "28px", boxSizing: "border-box", background: "#F6F4F3", display: "flex", flexDirection: "column", justifyContent: "center", gap: "6px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B" }}>{c.t041}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "32px", letterSpacing: "-0.03em", lineHeight: "1" }}>{c.t042}</span>
<span style={{ fontSize: "14px", lineHeight: "1.5", color: "#5A606B" }}>{c.t043}</span>
</div>
<span aria-hidden="true" style={{ flex: "0 1 72px", minWidth: "32px", height: "2px", background: "#16181C" }}></span><svg aria-hidden="true" width="10" height="14" viewBox="0 0 10 14" style={{ flex: "0 0 auto", marginLeft: "-2px" }}><path d="M0 0 L10 7 L0 14 Z" fill="#16181C" /></svg>
<div style={{ flex: "0 1 280px", marginLeft: "8px", minHeight: "200px", padding: "28px", boxSizing: "border-box", background: "#16181C", color: "#FFFFFF", display: "flex", flexDirection: "column", justifyContent: "center", gap: "6px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C9CCD1" }}>{c.t044}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "32px", letterSpacing: "-0.03em", lineHeight: "1" }}>{c.t045}</span>
<span style={{ fontSize: "14px", lineHeight: "1.5", color: "#C9CCD1" }}>{c.t046}</span>
</div>
</div>
</div>
</section>


<CalendarSection id="nt-calendar" title={c.cal_title} subscribeLabel={c.cal_sub} entries={entries} filters={[{ id: "all", label: c.flt_all ?? "" }, { id: "u18m", label: c.flt_u18men ?? "", slugs: ["u18m", "u18"] }, { id: "u18w", label: c.flt_u18women ?? "", slugs: ["u18w", "u18"] }, { id: "u20", label: c.flt_u20men ?? "", slugs: ["u20"] }]} note={c.cal_note} />
<section id="parents" style={{ position: "relative", overflow: "hidden", background: "#16181C", color: "#FFFFFF", padding: "0 40px" }}>
<svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: "0" }}>
<defs>
<pattern id="ntpDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.6" fill="#FFFFFF" /></pattern>
<linearGradient id="ntpFade" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="0.7" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
<mask id="ntpMask"><rect width="100%" height="100%" fill="url(#ntpFade)" /></mask>
</defs>
<rect width="100%" height="100%" fill="url(#ntpDots)" opacity="0.28" mask="url(#ntpMask)" />
</svg>
<div className="dce-reveal" style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "128px 36px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "56px" }}>
<div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: "22px" }}>
<span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}><span aria-hidden="true" style={{ width: "8px", height: "8px", background: "#C8102E" }}></span>{c.t047}</span>
<h2 className="dce-h2" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>{c.t048}</h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#C9CCD1", maxWidth: "440px" }}>{c.t049}</p>
</div>
<div style={{ flex: "1.4 1 560px", display: "flex", flexWrap: "wrap", gap: "1px", background: "rgba(255,255,255,0.14)", alignSelf: "flex-start" }}>

<div style={{ flex: "1 1 260px", minHeight: "190px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px", background: "#16181C", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t050}</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>{c.t051}</span>
</div>

<div style={{ flex: "1 1 260px", minHeight: "190px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px", background: "#16181C", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t052}</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>{c.t053}</span>
</div>

<div style={{ flex: "1 1 260px", minHeight: "190px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px", background: "#16181C", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t054}</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>{c.t055}</span>
</div>

<div style={{ flex: "1 1 260px", minHeight: "190px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px", background: "#16181C", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t056}</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>{c.t057}</span>
</div>

</div>
</div>
</section>


<section style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "144px 36px 144px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "56px" }}>
<div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "20px", alignSelf: "flex-start" }}>
<h2 className="dce-h2" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>{c.t058}</h2>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>{c.t059}</p>
<Link href="/contact" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "48px", padding: "0 22px", border: "1px solid #16181C", borderRadius: "2px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>{c.t060}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#16181C" strokeWidth="1.6" /></svg></Link>
</div>
<div style={{ flex: "1.6 1 560px", borderTop: "2px solid #16181C" }}>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t061}<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>{c.t062}</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t063}<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>{c.t064}</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t065}<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>{c.t066}</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t067}<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>{c.t068}</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t069}<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>{c.t070}</p></details>

</div>
</div>
</section>


    </main>
  )
}
