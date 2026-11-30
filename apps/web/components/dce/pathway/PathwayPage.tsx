import type { JSX } from "react"
import Link from "@/components/dce/LocaleLink"
import { BirthYearFinder } from "@/components/dce/pathway/BirthYearFinder"

/* Ported from the approved design (A+ Belgian red). Text in [brackets]
   is placeholder copy to be replaced with real content. */
export function PathwayPage(): JSX.Element {
  return (
    <main data-pagefind-body className="dce-page" style={{ background: "#FFFFFF" }}>
<section style={{ position: "relative", background: "#16181C", color: "#FFFFFF", overflow: "hidden" }}>
<div style={{ position: "absolute", inset: "0", background: "#2A2E34" }}></div>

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
<nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "#C9CCD1" }}><Link href="/" style={{ color: "#C9CCD1", textDecoration: "none" }}>Home</Link> <span aria-hidden="true">/</span> <span style={{ color: "#FFFFFF" }}>The pathway</span></nav>
<h1 className="dce-h1" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "88px", lineHeight: "0.95", letterSpacing: "-0.04em" }}>The pathway</h1>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#E2E4E8", maxWidth: "600px" }}>From your club to the national team. Find your birth year and see where you play this season, and what comes after.</p>
</div>
<div style={{ flex: "1 1 300px", padding: "4px 36px", borderLeft: "1px solid rgba(255,255,255,0.25)", display: "flex", flexDirection: "column", gap: "8px", boxSizing: "border-box" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}>Season 2026–27</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.03em", lineHeight: "1" }}>Born 2007 – 2013</span>
<span style={{ fontSize: "15px", color: "#C9CCD1" }}>Talent Pool and national teams</span>
</div>
</div>
</div>
</section>
<BirthYearFinder />
<section aria-labelledby="stages" style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 36px 0", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "flex-start" }}>
<div style={{ flex: "1 1 320px", maxWidth: "400px", position: "sticky", top: "32px", display: "flex", flexDirection: "column", gap: "20px" }}>
<h2 className="dce-h2" id="stages" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>Every step, explained</h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3E434B" }}>The boys’ pathway: from your club, through three Talent Pool years, to the U18 and U20 national teams.</p>
<div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "12px", fontSize: "14px", color: "#3E434B" }}>
<span style={{ display: "flex", alignItems: "center", gap: "10px" }}><span style={{ width: "12px", height: "12px", borderRadius: "50%", border: "2px solid #8C919A", boxSizing: "border-box" }}></span>In your club</span>
<span style={{ display: "flex", alignItems: "center", gap: "10px" }}><span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#C8102E" }}></span>Talent Pool</span>
<span style={{ display: "flex", alignItems: "center", gap: "10px" }}><span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#16181C" }}></span>National team</span>
</div>
</div>
<ol style={{ flex: "2 1 600px", listStyle: "none", margin: "0", padding: "0" }}>

<li className="dce-reveal" style={{ position: "relative", display: "flex", gap: "32px", paddingBottom: "44px" }}>
<span aria-hidden="true" style={{ position: "absolute", left: "10px", top: "22px", bottom: "-4px", width: "2px", background: "#C8102E" }}></span>
<span aria-hidden="true" style={{ position: "absolute", left: "0", top: "4px", width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", background: "#FFFFFF", border: "2px solid #8C919A" }}></span>
<div style={{ flex: "1 1 auto", display: "flex", flexWrap: "wrap", gap: "12px 40px", padding: "0 0 40px 52px", borderBottom: "1px solid #E5E6E9" }}>
<div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B" }}>In your club</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>Your club</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>U13 and younger</span>
</div>
<div style={{ flex: "1.4 1 300px", display: "flex", flexDirection: "column", gap: "14px" }}>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>Every player starts in a club. Play a lot, try every position, learn to love the game.</p>
<span style={{ fontSize: "14px", color: "#16181C" }}><span style={{ color: "#5A606B" }}>What it looks like:</span> club practices and games, all season</span>

</div>
</div>
</li>

<li className="dce-reveal" style={{ position: "relative", display: "flex", gap: "32px", paddingBottom: "44px" }}>
<span aria-hidden="true" style={{ position: "absolute", left: "10px", top: "22px", bottom: "-4px", width: "2px", background: "#C8102E" }}></span>
<span aria-hidden="true" style={{ position: "absolute", left: "0", top: "4px", width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", background: "#FFFFFF", border: "2px solid #C8102E" }}></span>
<div style={{ flex: "1 1 auto", display: "flex", flexWrap: "wrap", gap: "12px 40px", padding: "0 0 40px 52px", borderBottom: "1px solid #E5E6E9" }}>
<div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>Every year</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>Selection day</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>Born 2011–2013</span>
</div>
<div style={{ flex: "1.4 1 300px", display: "flex", flexDirection: "column", gap: "14px" }}>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>Clubs put players forward and federation scouts call players up, in Belgium and abroad. 3 vs 3 on the ice plus physical tests.</p>
<span style={{ fontSize: "14px", color: "#16181C" }}><span style={{ color: "#5A606B" }}>What it looks like:</span> one full day before the season</span>
<Link href="/talent-pool#selection" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>How selection works <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
</div>
</li>

<li className="dce-reveal" style={{ position: "relative", display: "flex", gap: "32px", paddingBottom: "44px" }}>
<span aria-hidden="true" style={{ position: "absolute", left: "10px", top: "22px", bottom: "-4px", width: "2px", background: "#C8102E" }}></span>
<span aria-hidden="true" style={{ position: "absolute", left: "0", top: "4px", width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", background: "#C8102E" }}></span>
<div style={{ flex: "1 1 auto", display: "flex", flexWrap: "wrap", gap: "12px 40px", padding: "0 0 40px 52px", borderBottom: "1px solid #E5E6E9" }}>
<div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>Talent Pool</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>U14</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>Born 2013</span>
</div>
<div style={{ flex: "1.4 1 300px", display: "flex", flexDirection: "column", gap: "14px" }}>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>The first Talent Pool year: the basics of skating and puck skills, and learning to train like an athlete.</p>
<span style={{ fontSize: "14px", color: "#16181C" }}><span style={{ color: "#5A606B" }}>What it looks like:</span> [8] Talent Pool days, next to club hockey</span>
<Link href="/talentpools/u14" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>Go to U14 <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
</div>
</li>

<li className="dce-reveal" style={{ position: "relative", display: "flex", gap: "32px", paddingBottom: "44px" }}>
<span aria-hidden="true" style={{ position: "absolute", left: "10px", top: "22px", bottom: "-4px", width: "2px", background: "#C8102E" }}></span>
<span aria-hidden="true" style={{ position: "absolute", left: "0", top: "4px", width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", background: "#C8102E" }}></span>
<div style={{ flex: "1 1 auto", display: "flex", flexWrap: "wrap", gap: "12px 40px", padding: "0 0 40px 52px", borderBottom: "1px solid #E5E6E9" }}>
<div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>Talent Pool</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>U15</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>Born 2012</span>
</div>
<div style={{ flex: "1.4 1 300px", display: "flex", flexDirection: "column", gap: "14px" }}>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>More detail on the ice and more responsibility off it. A first look at national team hockey.</p>
<span style={{ fontSize: "14px", color: "#16181C" }}><span style={{ color: "#5A606B" }}>What it looks like:</span> [8] Talent Pool days and a U15 camp</span>
<Link href="/talentpools/u15" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>Go to U15 <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
</div>
</li>

<li className="dce-reveal" style={{ position: "relative", display: "flex", gap: "32px", paddingBottom: "44px" }}>
<span aria-hidden="true" style={{ position: "absolute", left: "10px", top: "22px", bottom: "-4px", width: "2px", background: "#16181C" }}></span>
<span aria-hidden="true" style={{ position: "absolute", left: "0", top: "4px", width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", background: "#C8102E" }}></span>
<div style={{ flex: "1 1 auto", display: "flex", flexWrap: "wrap", gap: "12px 40px", padding: "0 0 40px 52px", borderBottom: "1px solid #E5E6E9" }}>
<div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>Talent Pool</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>U16</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>Born 2011</span>
</div>
<div style={{ flex: "1.4 1 300px", display: "flex", flexDirection: "column", gap: "14px" }}>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>The last Talent Pool year: preparing players for the step to the U18 national team.</p>
<span style={{ fontSize: "14px", color: "#16181C" }}><span style={{ color: "#5A606B" }}>What it looks like:</span> Talent Pool days, camps and [international games]</span>
<Link href="/talentpools/u16" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>Go to U16 <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
</div>
</li>

<li className="dce-reveal" style={{ position: "relative", display: "flex", gap: "32px", paddingBottom: "44px" }}>
<span aria-hidden="true" style={{ position: "absolute", left: "10px", top: "22px", bottom: "-4px", width: "2px", background: "#16181C" }}></span>
<span aria-hidden="true" style={{ position: "absolute", left: "0", top: "4px", width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", background: "#16181C" }}></span>
<div style={{ flex: "1 1 auto", display: "flex", flexWrap: "wrap", gap: "12px 40px", padding: "0 0 40px 52px", borderBottom: "1px solid #E5E6E9" }}>
<div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#16181C" }}>National team</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>U18 Men</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>Born 2009–2010</span>
</div>
<div style={{ flex: "1.4 1 300px", display: "flex", flexDirection: "column", gap: "14px" }}>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>The first national team. Training camps and the IIHF U18 World Championship.</p>
<span style={{ fontSize: "14px", color: "#16181C" }}><span style={{ color: "#5A606B" }}>What it looks like:</span> camps through the season, a World Championship in spring</span>
<Link href="/national-teams/u18m" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>Go to U18 Men <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
</div>
</li>

<li className="dce-reveal" style={{ position: "relative", display: "flex", gap: "32px", paddingBottom: "44px" }}>
<span aria-hidden="true" style={{ display: "none" }}></span>
<span aria-hidden="true" style={{ position: "absolute", left: "0", top: "4px", width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", background: "#16181C" }}></span>
<div style={{ flex: "1 1 auto", display: "flex", flexWrap: "wrap", gap: "12px 40px", padding: "0 0 40px 52px", borderBottom: "1px solid #E5E6E9" }}>
<div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#16181C" }}>National team</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>U20 Men</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>Born 2007–2008</span>
</div>
<div style={{ flex: "1.4 1 300px", display: "flex", flexDirection: "column", gap: "14px" }}>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>The last youth step and the bridge to senior hockey: the IIHF U20 World Championship.</p>
<span style={{ fontSize: "14px", color: "#16181C" }}><span style={{ color: "#5A606B" }}>What it looks like:</span> camps and a World Championship in winter</span>
<Link href="/national-teams/u20" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>Go to U20 Men <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
</div>
</li>

</ol>
</div>
</section>
<section aria-labelledby="years" style={{ marginTop: "128px", background: "#F6F4F3", padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "120px 36px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "flex-start" }}>
<div style={{ flex: "1 1 320px", maxWidth: "400px", display: "flex", flexDirection: "column", gap: "20px" }}>
<h2 className="dce-h2" id="years" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>Birth years 2026–27</h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3E434B" }}>Who plays in which category this season. Categories move up one birth year every season, on [1 July].</p>
<a href="#" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M8 2v8M4.5 6.5 8 10l3.5-3.5M2.5 13.5h11" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg>Download for your club (PDF)</a>
</div>
<div style={{ flex: "2 1 600px" }}>
<table style={{ width: "100%", borderCollapse: "collapse", fontSize: "16px" }}>
<thead><tr style={{ borderBottom: "2px solid #16181C", textAlign: "left", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B" }}><th scope="col" style={{ padding: "14px 0", fontWeight: 600 }}>Category</th><th scope="col" style={{ padding: "14px 0", fontWeight: 600 }}>Born in</th><th scope="col" style={{ padding: "14px 0", fontWeight: 600 }}>Program</th><th scope="col" style={{ padding: "14px 0" }}><span style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden" }}>Link</span></th></tr></thead>
<tbody>

<tr style={{ borderBottom: "1px solid #D8DADE" }}>
<th scope="row" style={{ padding: "22px 0", textAlign: "left", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>U14</th>
<td style={{ padding: "22px 0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "22px", letterSpacing: "-0.015em" }}>2013</td>
<td style={{ padding: "22px 0", color: "#5A606B" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C8102E" }}></span>Talent Pool</span></td>
<td style={{ padding: "22px 0", textAlign: "right" }}><Link href="/talentpools/u14" aria-label="U14" style={{ display: "inline-flex", textDecoration: "none" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link></td>
</tr>

<tr style={{ borderBottom: "1px solid #D8DADE" }}>
<th scope="row" style={{ padding: "22px 0", textAlign: "left", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>U15</th>
<td style={{ padding: "22px 0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "22px", letterSpacing: "-0.015em" }}>2012</td>
<td style={{ padding: "22px 0", color: "#5A606B" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C8102E" }}></span>Talent Pool</span></td>
<td style={{ padding: "22px 0", textAlign: "right" }}><Link href="/talentpools/u15" aria-label="U15" style={{ display: "inline-flex", textDecoration: "none" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link></td>
</tr>

<tr style={{ borderBottom: "1px solid #D8DADE" }}>
<th scope="row" style={{ padding: "22px 0", textAlign: "left", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>U16</th>
<td style={{ padding: "22px 0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "22px", letterSpacing: "-0.015em" }}>2011</td>
<td style={{ padding: "22px 0", color: "#5A606B" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C8102E" }}></span>Talent Pool</span></td>
<td style={{ padding: "22px 0", textAlign: "right" }}><Link href="/talentpools/u16" aria-label="U16" style={{ display: "inline-flex", textDecoration: "none" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link></td>
</tr>

<tr style={{ borderBottom: "1px solid #D8DADE" }}>
<th scope="row" style={{ padding: "22px 0", textAlign: "left", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>Girls U14–16</th>
<td style={{ padding: "22px 0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "22px", letterSpacing: "-0.015em" }}>2011 – 2013</td>
<td style={{ padding: "22px 0", color: "#5A606B" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C8102E" }}></span>Talent Pool</span></td>
<td style={{ padding: "22px 0", textAlign: "right" }}><Link href="/talentpools/girls" aria-label="Girls U14–16" style={{ display: "inline-flex", textDecoration: "none" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link></td>
</tr>

<tr style={{ borderBottom: "1px solid #D8DADE" }}>
<th scope="row" style={{ padding: "22px 0", textAlign: "left", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>U18 Men</th>
<td style={{ padding: "22px 0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "22px", letterSpacing: "-0.015em" }}>2009 – 2010</td>
<td style={{ padding: "22px 0", color: "#5A606B" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#16181C" }}></span>National team</span></td>
<td style={{ padding: "22px 0", textAlign: "right" }}><Link href="/national-teams/u18m" aria-label="U18 Men" style={{ display: "inline-flex", textDecoration: "none" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link></td>
</tr>

<tr style={{ borderBottom: "1px solid #D8DADE" }}>
<th scope="row" style={{ padding: "22px 0", textAlign: "left", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>U18 Women</th>
<td style={{ padding: "22px 0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "22px", letterSpacing: "-0.015em" }}>2009 – 2010</td>
<td style={{ padding: "22px 0", color: "#5A606B" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#16181C" }}></span>National team</span></td>
<td style={{ padding: "22px 0", textAlign: "right" }}><Link href="/national-teams/u18w" aria-label="U18 Women" style={{ display: "inline-flex", textDecoration: "none" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link></td>
</tr>

<tr style={{ borderBottom: "1px solid #D8DADE" }}>
<th scope="row" style={{ padding: "22px 0", textAlign: "left", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>U20 Men</th>
<td style={{ padding: "22px 0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "22px", letterSpacing: "-0.015em" }}>2007 – 2008</td>
<td style={{ padding: "22px 0", color: "#5A606B" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#16181C" }}></span>National team</span></td>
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
<h2 className="dce-h2" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "40px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>Not on the pathway yet? You stay in the game.</h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#C9CCD1", maxWidth: "480px" }}>Players grow at different speeds. Every season there is a new selection day, and many players join the Talent Pool a year later. Keep developing in your club.</p>
<Link href="/talent-pool#selection" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#FFFFFF", textDecoration: "none" }}>How players get in <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
<div className="dce-reveal" style={{ flex: "1 1 460px", padding: "8px 36px 8px 56px", borderLeft: "1px solid rgba(255,255,255,0.2)", display: "flex", flexDirection: "column", gap: "18px", boxSizing: "border-box" }}>
<svg aria-hidden="true" width="44" height="44" viewBox="0 0 44 44"><rect x="9" y="7" width="26" height="30" rx="3" fill="none" stroke="#C8102E" strokeWidth="3" /><path d="M9 17h26M9 27h26M22 7v30" fill="none" stroke="#C8102E" strokeWidth="2" /></svg>
<h2 className="dce-h2" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "40px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>Goalies: extra training at every step.</h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#C9CCD1", maxWidth: "480px" }}>Goalie Development runs alongside the whole pathway and is open to every young goalie, in the Talent Pool or not.</p>
<Link href="/goalies" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#FFFFFF", textDecoration: "none" }}>Goalie Development <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></Link>
</div>
</div>
</section>
    </main>
  )
}
