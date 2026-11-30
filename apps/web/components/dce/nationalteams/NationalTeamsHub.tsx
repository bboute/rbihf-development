import type { JSX } from "react"
import Link from "@/components/dce/LocaleLink"
import type { CalendarEntry } from "@/lib/calendar"
import { CalendarSection } from "@/components/dce/shared/CalendarSection"

/* Ported from the approved design (A+ Belgian red). Text in [brackets]
   is placeholder copy to be replaced with real content. */
export function NationalTeamsHub({
  entries,
}: {
  entries: CalendarEntry[]
}): JSX.Element {
  return (
    <main data-pagefind-body className="dce-page" style={{ background: "#FFFFFF" }}>
<section style={{ position: "relative", background: "#16181C", color: "#FFFFFF", overflow: "hidden" }}>
<div style={{ position: "absolute", inset: "0", background: "#2A2E34" }}></div>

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
<nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "#C9CCD1" }}><Link href="/" style={{ color: "#C9CCD1", textDecoration: "none" }}>Home</Link> <span aria-hidden="true">/</span> <span style={{ color: "#FFFFFF" }}>National Teams</span></nav>
<h1 className="dce-h1" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "88px", lineHeight: "0.95", letterSpacing: "-0.04em" }}>National Teams</h1>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#E2E4E8", maxWidth: "600px" }}>The U18 Men, U18 Women and U20 Men: where the Talent Pool leads. Playing for Belgium means camps through the season and an IIHF World Championship at the end of it.</p>
</div>
<div style={{ flex: "1 1 300px", padding: "4px 36px", borderLeft: "1px solid rgba(255,255,255,0.25)", display: "flex", flexDirection: "column", gap: "8px", boxSizing: "border-box" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}>Next tournament</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "32px", letterSpacing: "-0.025em", lineHeight: "1.05" }}>U20 Men World Championship</span>
<span style={{ fontSize: "15px", color: "#C9CCD1" }}>Division [II A] · [Dates] · [City, country]</span>
</div>
</div>
</div>
</section>


<section aria-label="Teams" style={{ position: "relative", marginTop: "-136px", padding: "0 40px" }}>
<div className="dce-panel-in" style={{ maxWidth: "1280px", margin: "0 auto", background: "#FFFFFF", boxShadow: "0 24px 48px rgba(18,19,22,0.10)", padding: "48px 0 44px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", rowGap: "40px" }}>

<Link href="/national-teams/u18m" style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "14px", padding: "0 36px", boxSizing: "border-box", textDecoration: "none", color: "#16181C" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A606B" }}>Born 2009 – 2010</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.035em", lineHeight: "1" }}>U18 Men</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#3E434B" }}>The first national team. For most players, the step straight after the Talent Pool.</span>
<span style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "8px", paddingTop: "18px", borderTop: "1px solid #E5E6E9" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>World Championship</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em" }}>Division [II A] · [April 2027]</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>[City, country]</span>
</span>
<span style={{ marginTop: "auto", paddingTop: "16px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600 }}>Go to U18 Men <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</Link>

<Link href="/national-teams/u18w" style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "14px", padding: "0 36px", boxSizing: "border-box", textDecoration: "none", color: "#16181C", borderLeft: "1px solid #E5E6E9" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A606B" }}>Born 2009 – 2010</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.035em", lineHeight: "1" }}>U18 Women</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#3E434B" }}>The national team for girls, after the Girls Talent Pool U14–16.</span>
<span style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "8px", paddingTop: "18px", borderTop: "1px solid #E5E6E9" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>World Championship</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em" }}>Division [I B] · [January 2027]</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>[City, country]</span>
</span>
<span style={{ marginTop: "auto", paddingTop: "16px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600 }}>Go to U18 Women <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</Link>

<Link href="/national-teams/u20" style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "14px", padding: "0 36px", boxSizing: "border-box", textDecoration: "none", color: "#16181C", borderLeft: "1px solid #E5E6E9" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A606B" }}>Born 2007 – 2008</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.035em", lineHeight: "1" }}>U20 Men</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#3E434B" }}>The last youth team and the bridge to senior hockey and the senior national team.</span>
<span style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "8px", paddingTop: "18px", borderTop: "1px solid #E5E6E9" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>World Championship</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em" }}>Division [II A] · [December 2026]</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>[City, country]</span>
</span>
<span style={{ marginTop: "auto", paddingTop: "16px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600 }}>Go to U20 Men <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</Link>

</div>
</section>


<section aria-labelledby="callup" style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 36px 0", boxSizing: "border-box" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "24px 48px", alignItems: "flex-end", marginBottom: "56px" }}>
<h2 className="dce-h2" id="callup" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02", flex: "1 1 520px", maxWidth: "760px" }}>How players are called up</h2>
<p style={{ flex: "1 1 340px", margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3E434B" }}>You can&apos;t sign up for a national team. There are three ways onto the staff&apos;s radar, and one road to the roster.</p>
</div>
<div className="dce-reveal" style={{ display: "flex", alignItems: "center" }}>
<div style={{ flex: "0 1 360px", display: "flex", flexDirection: "column", gap: "16px" }}><div style={{ height: "120px", padding: "18px 22px", boxSizing: "border-box", background: "#FFFFFF", boxShadow: "inset 0 0 0 1px #D8DADE", display: "flex", flexDirection: "column", justifyContent: "center", gap: "4px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B" }}>U14 – U16</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em", lineHeight: "1.1" }}>Talent Pool</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>We already know these players well.</span>
</div><div style={{ height: "120px", padding: "18px 22px", boxSizing: "border-box", background: "#FFFFFF", boxShadow: "inset 0 0 0 2px #C8102E", display: "flex", flexDirection: "column", justifyContent: "center", gap: "4px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>Twice a season</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em", lineHeight: "1.1" }}>Test days</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>Clubs send their best players. <a href="#nt-calendar" style={{ fontWeight: 600, color: "#C8102E", textDecoration: "none" }}>Dates →</a></span>
</div><div style={{ height: "120px", padding: "18px 22px", boxSizing: "border-box", background: "#FFFFFF", boxShadow: "inset 0 0 0 1px #D8DADE", display: "flex", flexDirection: "column", justifyContent: "center", gap: "4px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B" }}>Scouting</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em", lineHeight: "1.1" }}>Belgians abroad</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>Players at clubs and academies abroad.</span>
</div></div>
<svg aria-hidden="true" viewBox="0 0 160 392" preserveAspectRatio="none" style={{ flex: "1 1 100px", minWidth: "80px", height: "392px", display: "block" }}>
<path d="M0 60 C 80 60, 80 196, 152 196" fill="none" stroke="#8C919A" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
<path d="M0 332 C 80 332, 80 196, 152 196" fill="none" stroke="#8C919A" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
<path d="M0 196 L 152 196" fill="none" stroke="#C8102E" strokeWidth="2" vectorEffect="non-scaling-stroke" />
</svg>
<span aria-hidden="true" style={{ flex: "0 0 auto", width: "10px", height: "10px", marginLeft: "-6px", borderRadius: "50%", background: "#C8102E" }}></span>
<div style={{ flex: "0 1 280px", marginLeft: "12px", minHeight: "200px", padding: "28px", boxSizing: "border-box", background: "#F6F4F3", display: "flex", flexDirection: "column", justifyContent: "center", gap: "6px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B" }}>Invited by email</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "32px", letterSpacing: "-0.03em", lineHeight: "1" }}>Camps</span>
<span style={{ fontSize: "14px", lineHeight: "1.5", color: "#5A606B" }}>Training, games and testing. Every camp is a new chance.</span>
</div>
<span aria-hidden="true" style={{ flex: "0 1 72px", minWidth: "32px", height: "2px", background: "#16181C" }}></span><svg aria-hidden="true" width="10" height="14" viewBox="0 0 10 14" style={{ flex: "0 0 auto", marginLeft: "-2px" }}><path d="M0 0 L10 7 L0 14 Z" fill="#16181C" /></svg>
<div style={{ flex: "0 1 280px", marginLeft: "8px", minHeight: "200px", padding: "28px", boxSizing: "border-box", background: "#16181C", color: "#FFFFFF", display: "flex", flexDirection: "column", justifyContent: "center", gap: "6px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C9CCD1" }}>Picked after the last camp</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "32px", letterSpacing: "-0.03em", lineHeight: "1" }}>The roster</span>
<span style={{ fontSize: "14px", lineHeight: "1.5", color: "#C9CCD1" }}>Representing Belgium at the IIHF World Championship.</span>
</div>
</div>
</div>
</section>


<CalendarSection id="nt-calendar" title={'National teams calendar'} subscribeLabel={'Subscribe'} entries={entries} filters={[{ id: "all", label: "All" }, { id: "u18m", label: "U18 Men", slugs: ["u18m", "u18"] }, { id: "u18w", label: "U18 Women", slugs: ["u18w", "u18"] }, { id: "u20", label: "U20 Men", slugs: ["u20"] }]} note={'Camps are for invited players. Tournament dates are set by the IIHF; invitations and details go to players by email.'} />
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
<span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}><span aria-hidden="true" style={{ width: "8px", height: "8px", background: "#C8102E" }}></span>For parents</span>
<h2 className="dce-h2" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>Your child is called up. What now?</h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#C9CCD1", maxWidth: "440px" }}>A call-up comes with practical questions. Here is what we take care of, and what we ask from you.</p>
</div>
<div style={{ flex: "1.4 1 560px", display: "flex", flexWrap: "wrap", gap: "1px", background: "rgba(255,255,255,0.14)", alignSelf: "flex-start" }}>

<div style={{ flex: "1 1 260px", minHeight: "190px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px", background: "#16181C", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>Travel and stay</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>The federation books travel, hotels and meals for camps and tournaments. Players travel with the team.</span>
</div>

<div style={{ flex: "1 1 260px", minHeight: "190px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px", background: "#16181C", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>School</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>We provide an official letter for school absences during camps and tournaments.</span>
</div>

<div style={{ flex: "1 1 260px", minHeight: "190px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px", background: "#16181C", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>Costs</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>Any contribution is explained in the invitation email, before you confirm.</span>
</div>

<div style={{ flex: "1 1 260px", minHeight: "190px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px", background: "#16181C", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>During the tournament</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>The team manager is your contact. You get the schedule, live stream links and updates by email.</span>
</div>

</div>
</div>
</section>


<section style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "144px 36px 144px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "56px" }}>
<div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "20px", alignSelf: "flex-start" }}>
<h2 className="dce-h2" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>Questions about the national teams</h2>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>Didn&apos;t find your answer?</p>
<Link href="/contact" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "48px", padding: "0 22px", border: "1px solid #16181C", borderRadius: "2px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>Contact the national teams<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#16181C" strokeWidth="1.6" /></svg></Link>
</div>
<div style={{ flex: "1.6 1 560px", borderTop: "2px solid #16181C" }}>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>Can my child sign up for a national team?<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>Not directly. Clubs can send their best players to the two test days each season, and the staff follow every Talent Pool player. Talk to your club coach if you think your child is ready.</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>My child plays abroad. Can they be called up?<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>Yes. Let us know their club, league and birth year so our staff can follow them.</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>Who can play for Belgium?<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>Players need to be eligible under IIHF rules for Belgium. [Short summary or link to the IIHF eligibility rules.]</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>How much does it cost?<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>Any contribution is explained in the invitation email, before you confirm.</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>Can we watch the World Championship?<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>Yes. Parents are welcome. Tickets and live stream links are shared with families before the tournament.</p></details>

</div>
</div>
</section>


    </main>
  )
}
