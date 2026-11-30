import type { JSX } from "react"
import type { Copy } from "@/lib/copy"
import Link from "@/components/dce/LocaleLink"
import type { CalendarEntry } from "@/lib/calendar"
import { CalendarSection } from "@/components/dce/shared/CalendarSection"

/* Ported from the approved design (A+ Belgian red). Text in [brackets]
   is placeholder copy to be replaced with real content. */
export function TalentPoolHub({
  entries,
  c,
}: {
  entries: CalendarEntry[]
  c: Copy
}): JSX.Element {
  return (
    <main data-pagefind-body className="dce-page" style={{ background: "#FFFFFF" }}>
<section style={{ position: "relative", background: "#16181C", color: "#FFFFFF", overflow: "hidden" }}>
<div style={{ position: "absolute", inset: "0", background: "#3A3F47" }}></div>

<div style={{ position: "absolute", inset: "0", background: "linear-gradient(to top, rgba(18,19,22,0.94) 0%, rgba(18,19,22,0.55) 60%, rgba(18,19,22,0.35) 100%)" }}></div>
<svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: "0" }}>
<defs>
<pattern id="tpDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.6" fill="#FFFFFF" /></pattern>
<linearGradient id="tpDotsFade" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="0.7" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
<mask id="tpDotsMask"><rect width="100%" height="100%" fill="url(#tpDotsFade)" /></mask>
</defs>
<rect width="100%" height="100%" fill="url(#tpDots)" opacity="0.28" mask="url(#tpDotsMask)" />
</svg>
<div style={{ position: "relative", padding: "0 40px" }}>
<div className="dce-hero-in" style={{ maxWidth: "1280px", margin: "0 auto", padding: "96px 0 168px", display: "flex", flexWrap: "wrap", alignItems: "flex-end" }}>
<div style={{ flex: "2 1 600px", padding: "0 36px", display: "flex", flexDirection: "column", gap: "22px", boxSizing: "border-box" }}>
<nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "#C9CCD1" }}><Link href="/" style={{ color: "#C9CCD1", textDecoration: "none" }}>{c.t001}</Link> <span aria-hidden="true">/</span>{" "}{c.t002}</nav>
<h1 className="dce-h1" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "88px", lineHeight: "0.95", letterSpacing: "-0.04em" }}>{c.t003}</h1>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#E2E4E8", maxWidth: "560px" }}>{c.t004}</p>
</div>
<div style={{ flex: "1 1 300px", padding: "4px 36px", borderLeft: "1px solid rgba(255,255,255,0.25)", display: "flex", flexDirection: "column", gap: "10px", boxSizing: "border-box" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}>{c.t005}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t006}</span>
<span style={{ fontSize: "15px", lineHeight: "1.5", color: "#C9CCD1" }}>{c.t007}<br />{c.t008}</span>
<a href="#tp-calendar" style={{ marginTop: "6px", fontSize: "15px", fontWeight: 600, color: "#FFFFFF", textDecoration: "none" }}>{c.t009}</a>
</div>
</div>
</div>
</section>


<section aria-label="Categories" style={{ position: "relative", marginTop: "-72px", padding: "0 40px" }}>
<div className="dce-panel-in" style={{ maxWidth: "1280px", margin: "0 auto", background: "#FFFFFF", boxShadow: "0 24px 48px rgba(18,19,22,0.10)", display: "flex", flexWrap: "wrap" }}>

<Link href="/talentpools/u14" style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: "10px", padding: "36px 32px 32px", boxSizing: "border-box", textDecoration: "none", minHeight: "230px", borderRight: "1px solid #E5E6E9" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "30px", letterSpacing: "-0.025em", lineHeight: "1" }}>{c.t010}</span>
<span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#5A606B" }}>{c.t011}</span>
<span style={{ fontSize: "15px", lineHeight: "1.5", color: "#3E434B" }}>{c.t012}</span>
<span style={{ marginTop: "auto", paddingTop: "10px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#C8102E" }}>{c.t013}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</Link>

<Link href="/talentpools/u15" style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: "10px", padding: "36px 32px 32px", boxSizing: "border-box", textDecoration: "none", minHeight: "230px", borderRight: "1px solid #E5E6E9" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "30px", letterSpacing: "-0.025em", lineHeight: "1" }}>{c.t014}</span>
<span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#5A606B" }}>{c.t015}</span>
<span style={{ fontSize: "15px", lineHeight: "1.5", color: "#3E434B" }}>{c.t016}</span>
<span style={{ marginTop: "auto", paddingTop: "10px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#C8102E" }}>{c.t017}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</Link>

<Link href="/talentpools/u16" style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: "10px", padding: "36px 32px 32px", boxSizing: "border-box", textDecoration: "none", minHeight: "230px", borderRight: "1px solid #E5E6E9" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "30px", letterSpacing: "-0.025em", lineHeight: "1" }}>{c.t018}</span>
<span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#5A606B" }}>{c.t019}</span>
<span style={{ fontSize: "15px", lineHeight: "1.5", color: "#3E434B" }}>{c.t020}</span>
<span style={{ marginTop: "auto", paddingTop: "10px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#C8102E" }}>{c.t021}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</Link>

<Link href="/talentpools/girls" style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: "10px", padding: "36px 32px 32px", boxSizing: "border-box", textDecoration: "none", minHeight: "230px" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "30px", letterSpacing: "-0.025em", lineHeight: "1" }}>{c.t022}</span>
<span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#5A606B" }}>{c.t023}</span>
<span style={{ fontSize: "15px", lineHeight: "1.5", color: "#3E434B" }}>{c.t024}</span>
<span style={{ marginTop: "auto", paddingTop: "10px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#C8102E" }}>{c.t025}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</Link>

</div>
</section>




<section id="selection" style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 36px 0", boxSizing: "border-box" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "24px 48px", alignItems: "flex-end", marginBottom: "56px" }}>
<h2 className="dce-h2" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02", flex: "1 1 520px", maxWidth: "760px" }}>{c.t026}</h2>
<p style={{ flex: "1 1 340px", margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3E434B" }}>{c.t027}</p>
</div>
<ol style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexWrap: "wrap" }}>

<li style={{ flex: "1 1 280px", paddingRight: "40px", boxSizing: "border-box" }}>
<div style={{ position: "relative", height: "22px", marginBottom: "28px" }}><span aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", top: "10px", height: "2px", background: "#C8102E" }}></span><span aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", background: "#FFFFFF", border: "2px solid #16181C" }}></span></div>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "15px" }}>01</span>
<span style={{ display: "block", marginTop: "8px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em", lineHeight: "1.1" }}>{c.t028}</span>
<p style={{ margin: "12px 0 0", fontSize: "15px", lineHeight: "1.55", color: "#5A606B", maxWidth: "320px" }}>{c.t029}</p>
</li>

<li style={{ flex: "1 1 280px", paddingRight: "40px", boxSizing: "border-box" }}>
<div style={{ position: "relative", height: "22px", marginBottom: "28px" }}><span aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", top: "10px", height: "2px", background: "#C8102E" }}></span><span aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", background: "#FFFFFF", border: "2px solid #16181C" }}></span></div>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "15px" }}>02</span>
<span style={{ display: "block", marginTop: "8px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em", lineHeight: "1.1" }}>{c.t030}</span>
<p style={{ margin: "12px 0 0", fontSize: "15px", lineHeight: "1.55", color: "#5A606B", maxWidth: "320px" }}>{c.t031}</p>
</li>

<li style={{ flex: "1 1 280px", paddingRight: "40px", boxSizing: "border-box" }}>
<div style={{ position: "relative", height: "22px", marginBottom: "28px" }}><span aria-hidden="true" style={{ display: "none" }}></span><span aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", background: "#C8102E" }}></span></div>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "15px" }}>03</span>
<span style={{ display: "block", marginTop: "8px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em", lineHeight: "1.1" }}>{c.t032}</span>
<p style={{ margin: "12px 0 0", fontSize: "15px", lineHeight: "1.55", color: "#5A606B", maxWidth: "320px" }}>{c.t033}</p>
</li>

</ol>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 28px", marginTop: "56px", padding: "28px 32px", background: "#F6F4F3" }}>
<svg aria-hidden="true" width="44" height="44" viewBox="0 0 44 44"><path d="M 34 14 A 13 13 0 1 0 35 27" fill="none" stroke="#C8102E" strokeWidth="3" strokeLinecap="round" /><path d="M 28 13 L 35 13.5 L 34.5 6.5" fill="none" stroke="#C8102E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
<div style={{ flex: "1 1 420px", display: "flex", flexDirection: "column", gap: "4px" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.01em" }}>{c.t034}</span>
<span style={{ fontSize: "15px", lineHeight: "1.5", color: "#3E434B" }}>{c.t035}</span>
</div>
</div>
</div>
</section>


<CalendarSection id="tp-calendar" title={'Talent Pool calendar'} subscribeLabel={'Subscribe'} entries={entries} filters={[{ id: "all", label: "All" }, { id: "u14", label: "U14", slugs: ["u14"] }, { id: "u15", label: "U15", slugs: ["u15"] }, { id: "u16", label: "U16", slugs: ["u16"] }, { id: "girls", label: "Girls U14–16", slugs: ["girls"] }]} note={'Invitations and practical details are sent to selected players by email.'} />
<section id="practical" style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 36px 128px", boxSizing: "border-box" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "16px 48px", alignItems: "flex-end", marginBottom: "40px" }}>
<h2 className="dce-h2" style={{ margin: "0", flex: "1 1 520px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>{c.t036}</h2>
<p style={{ margin: "0", flex: "0 1 420px", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>{c.t037}</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", borderTop: "2px solid #16181C" }}><div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "10px", padding: "28px 40px 32px 0", boxSizing: "border-box", borderBottom: "1px solid #D8DADE" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t038}</span><span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>{c.t039}</span></div><div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "10px", padding: "28px 40px 32px 0", boxSizing: "border-box", borderBottom: "1px solid #D8DADE" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t040}</span><span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>{c.t041}</span></div><div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "10px", padding: "28px 40px 32px 0", boxSizing: "border-box", borderBottom: "1px solid #D8DADE" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t042}</span><span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>{c.t043}</span></div><div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "10px", padding: "28px 40px 32px 0", boxSizing: "border-box", borderBottom: "1px solid #D8DADE" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t044}</span><span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>{c.t045}</span></div><div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "10px", padding: "28px 40px 32px 0", boxSizing: "border-box", borderBottom: "1px solid #D8DADE" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t046}</span><span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>{c.t047}</span></div><div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "10px", padding: "28px 40px 32px 0", boxSizing: "border-box", borderBottom: "1px solid #D8DADE" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t048}</span><span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>{c.t049}</span></div></div>
</div>
</section>


<section id="club-coaches" style={{ position: "relative", overflow: "hidden", background: "#16181C", color: "#FFFFFF", padding: "0 40px" }}>
<svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: "0" }}>
<defs>
<pattern id="ccDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.6" fill="#FFFFFF" /></pattern>
<linearGradient id="ccDotsFade" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="0.7" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
<mask id="ccDotsMask"><rect width="100%" height="100%" fill="url(#ccDotsFade)" /></mask>
</defs>
<rect width="100%" height="100%" fill="url(#ccDots)" opacity="0.28" mask="url(#ccDotsMask)" />
</svg>
<div className="dce-reveal" style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "128px 36px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "56px" }}>
<div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: "22px" }}>
<span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}><span aria-hidden="true" style={{ width: "8px", height: "8px", background: "#C8102E" }}></span>{c.t050}</span>
<h2 className="dce-h2" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>{c.t051}</h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#C9CCD1", maxWidth: "440px" }}>{c.t052}</p>
</div>
<div style={{ flex: "1.4 1 560px", display: "flex", flexWrap: "wrap", gap: "1px", background: "rgba(255,255,255,0.14)", alignSelf: "flex-start" }}>

<a href="#selection" style={{ flex: "1 1 260px", minHeight: "200px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px", background: "#16181C", color: "#FFFFFF", textDecoration: "none", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t053}</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>{c.t054}</span>
<span style={{ marginTop: "auto", paddingTop: "12px" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</a>

<a href="#selection" style={{ flex: "1 1 260px", minHeight: "200px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px", background: "#16181C", color: "#FFFFFF", textDecoration: "none", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t055}</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>{c.t056}</span>
<span style={{ marginTop: "auto", paddingTop: "12px" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</a>

<a href="#tp-calendar" style={{ flex: "1 1 260px", minHeight: "200px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px", background: "#16181C", color: "#FFFFFF", textDecoration: "none", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t057}</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>{c.t058}</span>
<span style={{ marginTop: "auto", paddingTop: "12px" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</a>

<a href="#club-coaches" style={{ flex: "1 1 260px", minHeight: "200px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px", background: "#16181C", color: "#FFFFFF", textDecoration: "none", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t059}</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>{c.t060}</span>
<span style={{ marginTop: "auto", paddingTop: "12px" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</a>

</div>
</div>
</section>


<section style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 0 0", boxSizing: "border-box" }}>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "16px 48px", margin: "0 36px 48px" }}>
<h2 className="dce-h2" style={{ margin: "0 auto 0 0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1" }}>{c.t061}</h2>
<p style={{ margin: "0", flex: "0 1 420px", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>{c.t062}</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", rowGap: "48px" }}>

<div style={{ flex: "1 1 300px", padding: "0 36px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<div style={{ aspectRatio: "4 / 5", background: "#E5E6E9", position: "relative" }}></div>
<span style={{ marginTop: "22px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t063}</span>
<span style={{ marginTop: "6px", fontSize: "15px", color: "#5A606B" }}>{c.t064}</span>
<span style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>{c.t065}</span>
</div>

<div style={{ flex: "1 1 300px", padding: "0 36px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<div style={{ aspectRatio: "4 / 5", background: "#E5E6E9", position: "relative" }}></div>
<span style={{ marginTop: "22px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t066}</span>
<span style={{ marginTop: "6px", fontSize: "15px", color: "#5A606B" }}>{c.t067}</span>
<span style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>{c.t068}</span>
</div>

<div style={{ flex: "1 1 300px", padding: "0 36px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<div style={{ aspectRatio: "4 / 5", background: "#E5E6E9", position: "relative" }}></div>
<span style={{ marginTop: "22px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t069}</span>
<span style={{ marginTop: "6px", fontSize: "15px", color: "#5A606B" }}>{c.t070}</span>
<span style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>{c.t071}</span>
</div>

</div>
</div>
</section>


<section style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "144px 36px 144px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "56px" }}>
<div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "20px", alignSelf: "flex-start" }}>
<h2 className="dce-h2" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>{c.t072}</h2>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>{c.t073}</p>
<Link href="/contact" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "48px", padding: "0 22px", border: "1px solid #16181C", borderRadius: "2px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>{c.t074}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#16181C" strokeWidth="1.6" /></svg></Link>
</div>
<div style={{ flex: "1.6 1 560px", borderTop: "2px solid #16181C" }}>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t075}<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>{c.t076}</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t077}<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>{c.t078}</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t079}<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>{c.t080}</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t081}<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>{c.t082}</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>{c.t083}<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>{c.t084}</p></details>

</div>
</div>
</section>


    </main>
  )
}
