import type { JSX } from "react"
import type { Copy } from "@/lib/copy"
import { NO_EXTRAS, type PageExtras } from "@/lib/cms/extras"
import { PhotoSlot } from "@/components/dce/shared/PhotoSlot"
import Link from "@/components/dce/LocaleLink"
import { BirthYearFinder } from "@/components/dce/pathway/BirthYearFinder"

/* Ported from the approved design (A+ Belgian red). Text in [brackets]
   is placeholder copy to be replaced with real content. */
export function PathwayPage({ c, x = NO_EXTRAS }: { c: Copy; x?: PageExtras }): JSX.Element {
  return (
    <main data-pagefind-body className="dce-page" style={{ background: "#FFFFFF" }}>
<section style={{ position: "relative", background: "#16181C", color: "#FFFFFF", overflow: "hidden" }}>
<PhotoSlot photo={x.photos.hero} style={{ position: "absolute", inset: "0", background: "#2A2E34" }} />

<div style={{ position: "absolute", inset: "0", background: "linear-gradient(to top, rgba(18,19,22,0.94) 0%, rgba(18,19,22,0.55) 60%, rgba(18,19,22,0.35) 100%)" }}></div>
<svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: "0" }}>
<defs>
<pattern id="pwDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.6" fill="#FFFFFF" /></pattern>
<linearGradient id="pwFade" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="0.7" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
<mask id="pwMask"><rect width="100%" height="100%" fill="url(#pwFade)" /></mask>
</defs>
<rect width="100%" height="100%" fill="url(#pwDots)" opacity="0.28" mask="url(#pwMask)" />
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
<BirthYearFinder c={c} />
<section aria-labelledby="stages" style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 36px 0", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "flex-start" }}>
<div style={{ flex: "1 1 320px", maxWidth: "400px", position: "sticky", top: "32px", display: "flex", flexDirection: "column", gap: "20px" }}>
<h2 className="dce-h2" id="stages" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>{c.t008}</h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3E434B" }}>{c.t009}</p>
<div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "12px", fontSize: "14px", color: "#3E434B" }}>
<span style={{ display: "flex", alignItems: "center", gap: "10px" }}><span style={{ width: "12px", height: "12px", borderRadius: "50%", border: "2px solid #8C919A", boxSizing: "border-box" }}></span>{c.t010}</span>
<span style={{ display: "flex", alignItems: "center", gap: "10px" }}><span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#C8102E" }}></span>{c.t011}</span>
<span style={{ display: "flex", alignItems: "center", gap: "10px" }}><span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#16181C" }}></span>{c.t012}</span>
</div>
</div>
<ol style={{ flex: "2 1 600px", listStyle: "none", margin: "0", padding: "0" }}>

<li className="dce-reveal" style={{ position: "relative", display: "flex", gap: "32px", paddingBottom: "44px" }}>
<span aria-hidden="true" style={{ position: "absolute", left: "10px", top: "22px", bottom: "-4px", width: "2px", background: "#C8102E" }}></span>
<span aria-hidden="true" style={{ position: "absolute", left: "0", top: "4px", width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", background: "#FFFFFF", border: "2px solid #8C919A" }}></span>
<div style={{ flex: "1 1 auto", display: "flex", flexWrap: "wrap", gap: "12px 40px", padding: "0 0 40px 52px", borderBottom: "1px solid #E5E6E9" }}>
<div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B" }}>{c.t013}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>{c.t014}</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>{c.t015}</span>
</div>
<div style={{ flex: "1.4 1 300px", display: "flex", flexDirection: "column", gap: "14px" }}>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>{c.t016}</p>
<span style={{ fontSize: "14px", color: "#16181C" }}><span style={{ color: "#5A606B" }}>{c.t017}</span>{" "}{c.t018}</span>

</div>
</div>
</li>

<li className="dce-reveal" style={{ position: "relative", display: "flex", gap: "32px", paddingBottom: "44px" }}>
<span aria-hidden="true" style={{ position: "absolute", left: "10px", top: "22px", bottom: "-4px", width: "2px", background: "#C8102E" }}></span>
<span aria-hidden="true" style={{ position: "absolute", left: "0", top: "4px", width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", background: "#FFFFFF", border: "2px solid #C8102E" }}></span>
<div style={{ flex: "1 1 auto", display: "flex", flexWrap: "wrap", gap: "12px 40px", padding: "0 0 40px 52px", borderBottom: "1px solid #E5E6E9" }}>
<div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>{c.t019}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>{c.t020}</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>{c.t021}</span>
</div>
<div style={{ flex: "1.4 1 300px", display: "flex", flexDirection: "column", gap: "14px" }}>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>{c.t022}</p>
<span style={{ fontSize: "14px", color: "#16181C" }}><span style={{ color: "#5A606B" }}>{c.t023}</span>{" "}{c.t024}</span>
<Link href="/talent-pool#selection" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>{c.t025}{" "}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
</div>
</li>

<li className="dce-reveal" style={{ position: "relative", display: "flex", gap: "32px", paddingBottom: "44px" }}>
<span aria-hidden="true" style={{ position: "absolute", left: "10px", top: "22px", bottom: "-4px", width: "2px", background: "#C8102E" }}></span>
<span aria-hidden="true" style={{ position: "absolute", left: "0", top: "4px", width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", background: "#C8102E" }}></span>
<div style={{ flex: "1 1 auto", display: "flex", flexWrap: "wrap", gap: "12px 40px", padding: "0 0 40px 52px", borderBottom: "1px solid #E5E6E9" }}>
<div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>{c.t026}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>{c.t027}</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>{c.t028}</span>
</div>
<div style={{ flex: "1.4 1 300px", display: "flex", flexDirection: "column", gap: "14px" }}>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>{c.t029}</p>
<span style={{ fontSize: "14px", color: "#16181C" }}><span style={{ color: "#5A606B" }}>{c.t030}</span>{" "}{c.t031}</span>
<Link href="/talentpools/u14" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>{c.t032}{" "}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
</div>
</li>

<li className="dce-reveal" style={{ position: "relative", display: "flex", gap: "32px", paddingBottom: "44px" }}>
<span aria-hidden="true" style={{ position: "absolute", left: "10px", top: "22px", bottom: "-4px", width: "2px", background: "#C8102E" }}></span>
<span aria-hidden="true" style={{ position: "absolute", left: "0", top: "4px", width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", background: "#C8102E" }}></span>
<div style={{ flex: "1 1 auto", display: "flex", flexWrap: "wrap", gap: "12px 40px", padding: "0 0 40px 52px", borderBottom: "1px solid #E5E6E9" }}>
<div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>{c.t033}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>{c.t034}</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>{c.t035}</span>
</div>
<div style={{ flex: "1.4 1 300px", display: "flex", flexDirection: "column", gap: "14px" }}>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>{c.t036}</p>
<span style={{ fontSize: "14px", color: "#16181C" }}><span style={{ color: "#5A606B" }}>{c.t037}</span>{" "}{c.t038}</span>
<Link href="/talentpools/u15" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>{c.t039}{" "}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
</div>
</li>

<li className="dce-reveal" style={{ position: "relative", display: "flex", gap: "32px", paddingBottom: "44px" }}>
<span aria-hidden="true" style={{ position: "absolute", left: "10px", top: "22px", bottom: "-4px", width: "2px", background: "#16181C" }}></span>
<span aria-hidden="true" style={{ position: "absolute", left: "0", top: "4px", width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", background: "#C8102E" }}></span>
<div style={{ flex: "1 1 auto", display: "flex", flexWrap: "wrap", gap: "12px 40px", padding: "0 0 40px 52px", borderBottom: "1px solid #E5E6E9" }}>
<div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>{c.t040}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>{c.t041}</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>{c.t042}</span>
</div>
<div style={{ flex: "1.4 1 300px", display: "flex", flexDirection: "column", gap: "14px" }}>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>{c.t043}</p>
<span style={{ fontSize: "14px", color: "#16181C" }}><span style={{ color: "#5A606B" }}>{c.t044}</span>{" "}{c.t045}</span>
<Link href="/talentpools/u16" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>{c.t046}{" "}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
</div>
</li>

<li className="dce-reveal" style={{ position: "relative", display: "flex", gap: "32px", paddingBottom: "44px" }}>
<span aria-hidden="true" style={{ position: "absolute", left: "10px", top: "22px", bottom: "-4px", width: "2px", background: "#16181C" }}></span>
<span aria-hidden="true" style={{ position: "absolute", left: "0", top: "4px", width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", background: "#16181C" }}></span>
<div style={{ flex: "1 1 auto", display: "flex", flexWrap: "wrap", gap: "12px 40px", padding: "0 0 40px 52px", borderBottom: "1px solid #E5E6E9" }}>
<div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#16181C" }}>{c.t047}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>{c.t048}</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>{c.t049}</span>
</div>
<div style={{ flex: "1.4 1 300px", display: "flex", flexDirection: "column", gap: "14px" }}>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>{c.t050}</p>
<span style={{ fontSize: "14px", color: "#16181C" }}><span style={{ color: "#5A606B" }}>{c.t051}</span>{" "}{c.t052}</span>
<Link href="/national-teams/u18m" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>{c.t053}{" "}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
</div>
</li>

<li className="dce-reveal" style={{ position: "relative", display: "flex", gap: "32px", paddingBottom: "44px" }}>
<span aria-hidden="true" style={{ display: "none" }}></span>
<span aria-hidden="true" style={{ position: "absolute", left: "0", top: "4px", width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", background: "#16181C" }}></span>
<div style={{ flex: "1 1 auto", display: "flex", flexWrap: "wrap", gap: "12px 40px", padding: "0 0 40px 52px", borderBottom: "1px solid #E5E6E9" }}>
<div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#16181C" }}>{c.t054}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>{c.t055}</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>{c.t056}</span>
</div>
<div style={{ flex: "1.4 1 300px", display: "flex", flexDirection: "column", gap: "14px" }}>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>{c.t057}</p>
<span style={{ fontSize: "14px", color: "#16181C" }}><span style={{ color: "#5A606B" }}>{c.t058}</span>{" "}{c.t059}</span>
<Link href="/national-teams/u20" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>{c.t060}{" "}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
</div>
</li>

</ol>
</div>
</section>
<section aria-labelledby="years" style={{ marginTop: "128px", background: "#F6F4F3", padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "120px 36px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "flex-start" }}>
<div style={{ flex: "1 1 320px", maxWidth: "400px", display: "flex", flexDirection: "column", gap: "20px" }}>
<h2 className="dce-h2" id="years" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>{c.t061}</h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3E434B" }}>{c.t062}</p>
<a href="#" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M8 2v8M4.5 6.5 8 10l3.5-3.5M2.5 13.5h11" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg>{c.t063}</a>
</div>
<div style={{ flex: "2 1 600px" }}>
<table style={{ width: "100%", borderCollapse: "collapse", fontSize: "16px" }}>
<thead><tr style={{ borderBottom: "2px solid #16181C", textAlign: "left", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B" }}><th scope="col" style={{ padding: "14px 0", fontWeight: 600 }}>{c.t064}</th><th scope="col" style={{ padding: "14px 0", fontWeight: 600 }}>{c.t065}</th><th scope="col" style={{ padding: "14px 0", fontWeight: 600 }}>{c.t066}</th><th scope="col" style={{ padding: "14px 0" }}><span style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden" }}>{c.t067}</span></th></tr></thead>
<tbody>

<tr style={{ borderBottom: "1px solid #D8DADE" }}>
<th scope="row" style={{ padding: "22px 0", textAlign: "left", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t068}</th>
<td style={{ padding: "22px 0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "22px", letterSpacing: "-0.015em" }}>2013 – 2014</td>
<td style={{ padding: "22px 0", color: "#5A606B" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C8102E" }}></span>{c.t069}</span></td>
<td style={{ padding: "22px 0", textAlign: "right" }}><Link href="/talentpools/u14" aria-label="U14" style={{ display: "inline-flex", textDecoration: "none" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link></td>
</tr>

<tr style={{ borderBottom: "1px solid #D8DADE" }}>
<th scope="row" style={{ padding: "22px 0", textAlign: "left", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t070}</th>
<td style={{ padding: "22px 0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "22px", letterSpacing: "-0.015em" }}>2012 – 2013</td>
<td style={{ padding: "22px 0", color: "#5A606B" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C8102E" }}></span>{c.t071}</span></td>
<td style={{ padding: "22px 0", textAlign: "right" }}><Link href="/talentpools/u15" aria-label="U15" style={{ display: "inline-flex", textDecoration: "none" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link></td>
</tr>

<tr style={{ borderBottom: "1px solid #D8DADE" }}>
<th scope="row" style={{ padding: "22px 0", textAlign: "left", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t072}</th>
<td style={{ padding: "22px 0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "22px", letterSpacing: "-0.015em" }}>2011 – 2012</td>
<td style={{ padding: "22px 0", color: "#5A606B" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C8102E" }}></span>{c.t073}</span></td>
<td style={{ padding: "22px 0", textAlign: "right" }}><Link href="/talentpools/u16" aria-label="U16" style={{ display: "inline-flex", textDecoration: "none" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link></td>
</tr>

<tr style={{ borderBottom: "1px solid #D8DADE" }}>
<th scope="row" style={{ padding: "22px 0", textAlign: "left", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t074}</th>
<td style={{ padding: "22px 0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "22px", letterSpacing: "-0.015em" }}>2011 – 2013</td>
<td style={{ padding: "22px 0", color: "#5A606B" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C8102E" }}></span>{c.t075}</span></td>
<td style={{ padding: "22px 0", textAlign: "right" }}><Link href="/talentpools/girls" aria-label="Girls U14–16" style={{ display: "inline-flex", textDecoration: "none" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link></td>
</tr>

<tr style={{ borderBottom: "1px solid #D8DADE" }}>
<th scope="row" style={{ padding: "22px 0", textAlign: "left", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t076}</th>
<td style={{ padding: "22px 0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "22px", letterSpacing: "-0.015em" }}>2009 – 2010</td>
<td style={{ padding: "22px 0", color: "#5A606B" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#16181C" }}></span>{c.t077}</span></td>
<td style={{ padding: "22px 0", textAlign: "right" }}><Link href="/national-teams/u18m" aria-label="U18 Men" style={{ display: "inline-flex", textDecoration: "none" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link></td>
</tr>

<tr style={{ borderBottom: "1px solid #D8DADE" }}>
<th scope="row" style={{ padding: "22px 0", textAlign: "left", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t078}</th>
<td style={{ padding: "22px 0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "22px", letterSpacing: "-0.015em" }}>2009 – 2010</td>
<td style={{ padding: "22px 0", color: "#5A606B" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#16181C" }}></span>{c.t079}</span></td>
<td style={{ padding: "22px 0", textAlign: "right" }}><Link href="/national-teams/u18w" aria-label="U18 Women" style={{ display: "inline-flex", textDecoration: "none" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link></td>
</tr>

<tr style={{ borderBottom: "1px solid #D8DADE" }}>
<th scope="row" style={{ padding: "22px 0", textAlign: "left", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>{c.t080}</th>
<td style={{ padding: "22px 0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "22px", letterSpacing: "-0.015em" }}>2007 – 2008</td>
<td style={{ padding: "22px 0", color: "#5A606B" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#16181C" }}></span>{c.t081}</span></td>
<td style={{ padding: "22px 0", textAlign: "right" }}><Link href="/national-teams/u20" aria-label="U20 Men" style={{ display: "inline-flex", textDecoration: "none" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link></td>
</tr>

</tbody>
</table>
</div>
</div>
</section>
<section style={{ position: "relative", overflow: "hidden", background: "#16181C", color: "#FFFFFF", padding: "0 40px" }}>
<svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: "0" }}>
<defs>
<pattern id="pbDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.6" fill="#FFFFFF" /></pattern>
<linearGradient id="pbFade" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="0.7" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
<mask id="pbMask"><rect width="100%" height="100%" fill="url(#pbFade)" /></mask>
</defs>
<rect width="100%" height="100%" fill="url(#pbDots)" opacity="0.28" mask="url(#pbMask)" />
</svg>
<div className="dce-reveal" style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "120px 0", display: "flex", flexWrap: "wrap" }}>
<div className="dce-reveal" style={{ flex: "1 1 460px", padding: "8px 56px 8px 36px", display: "flex", flexDirection: "column", gap: "18px", boxSizing: "border-box" }}>
<svg aria-hidden="true" width="44" height="44" viewBox="0 0 44 44"><path d="M 34 14 A 13 13 0 1 0 35 27" fill="none" stroke="#C8102E" strokeWidth="3" strokeLinecap="round" /><path d="M 28 13 L 35 13.5 L 34.5 6.5" fill="none" stroke="#C8102E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
<h2 className="dce-h2" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "40px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>{c.t082}</h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#C9CCD1", maxWidth: "480px" }}>{c.t083}</p>
<Link href="/talent-pool#selection" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#FFFFFF", textDecoration: "none" }}>{c.t084}{" "}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
<div className="dce-reveal" style={{ flex: "1 1 460px", padding: "8px 36px 8px 56px", borderLeft: "1px solid rgba(255,255,255,0.2)", display: "flex", flexDirection: "column", gap: "18px", boxSizing: "border-box" }}>
<svg aria-hidden="true" width="44" height="44" viewBox="0 0 44 44"><rect x="9" y="7" width="26" height="30" rx="3" fill="none" stroke="#C8102E" strokeWidth="3" /><path d="M9 17h26M9 27h26M22 7v30" fill="none" stroke="#C8102E" strokeWidth="2" /></svg>
<h2 className="dce-h2" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "40px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>{c.t085}</h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#C9CCD1", maxWidth: "480px" }}>{c.t086}</p>
<Link href="/goalies" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#FFFFFF", textDecoration: "none" }}>{c.t087}{" "}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
</div>
</section>
    </main>
  )
}
