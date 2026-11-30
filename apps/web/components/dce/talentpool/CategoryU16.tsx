import type { JSX } from "react"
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
}: {
  entries: CalendarEntry[]
  next: NextEvent | null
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
<nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "#C9CCD1" }}><Link href="/" style={{ color: "#C9CCD1", textDecoration: "none" }}>Home</Link> <span aria-hidden="true">/</span> <Link href="/talent-pool" style={{ color: "#C9CCD1", textDecoration: "none" }}>Talent Pool</Link> <span aria-hidden="true">/</span> U16</nav>
<h1 className="dce-h1" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "88px", lineHeight: "0.95", letterSpacing: "-0.04em" }}>Talent Pool U16</h1>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#E2E4E8", maxWidth: "560px" }}>The last Talent Pool year: training and playing like a national team, and getting ready for the step to the U18 Men.</p>
</div>
<div style={{ flex: "1 1 300px", padding: "4px 36px", borderLeft: "1px solid rgba(255,255,255,0.25)", display: "flex", flexDirection: "column", gap: "8px", boxSizing: "border-box" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}>Season 2026–27</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.03em", lineHeight: "1" }}>Born in [year]</span>
<Link href="/pathway" style={{ marginTop: "8px", fontSize: "15px", fontWeight: 600, color: "#FFFFFF", textDecoration: "none" }}>All birth years →</Link>
</div>
</div>
</div>
</section>


<section aria-label="Key information" style={{ position: "relative", marginTop: "-72px", padding: "0 40px" }}>
<div className="dce-panel-in" style={{ maxWidth: "1280px", margin: "0 auto", background: "#FFFFFF", boxShadow: "0 24px 48px rgba(18,19,22,0.10)", display: "flex", flexWrap: "wrap" }}>
<div style={{ flex: "1 1 300px", padding: "32px 36px", borderRight: "1px solid #E5E6E9", display: "flex", flexDirection: "column", gap: "6px", boxSizing: "border-box" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C8102E" }}>Next U16 event</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "26px", letterSpacing: "-0.02em", lineHeight: "1.1", marginTop: "4px" }}>{next?.date ?? "To be announced"}</span>
<span style={{ fontSize: "16px", fontWeight: 600 }}>{next ? next.line : "New dates follow soon"}</span>
<span style={{ fontSize: "15px", color: "#5A606B" }}>{next?.venue ?? ""}</span>
<a href="#u15-calendar" style={{ marginTop: "auto", paddingTop: "10px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#C8102E", textDecoration: "none" }}>All U16 dates<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></a>
</div>
<div style={{ flex: "1 1 300px", padding: "32px 36px", borderRight: "1px solid #E5E6E9", display: "flex", flexDirection: "column", gap: "6px", boxSizing: "border-box" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A606B" }}>Before every Talent Pool day</span>
<ul style={{ listStyle: "none", margin: "8px 0 0", padding: "0", display: "flex", flexDirection: "column", gap: "10px" }}><li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.45", color: "#3E434B" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink: 0, marginTop: "3px" }}><path d="M3 8.5l3 3 7-7" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg><span>Invitation by email, about two weeks before</span></li><li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.45", color: "#3E434B" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink: 0, marginTop: "3px" }}><path d="M3 8.5l3 3 7-7" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg><span>Full gear plus training clothes for off-ice</span></li><li style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.45", color: "#3E434B" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink: 0, marginTop: "3px" }}><path d="M3 8.5l3 3 7-7" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg><span>Arrive 45 minutes before the start</span></li></ul>
<Link href="/talent-pool#practical" style={{ marginTop: "auto", paddingTop: "10px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#16181C", textDecoration: "none" }}>Practical information<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#16181C" strokeWidth="1.6" /></svg></Link>
</div>
<div style={{ flex: "1 1 300px", padding: "32px 36px", display: "flex", alignItems: "center", gap: "18px", boxSizing: "border-box" }}>
<span aria-hidden="true" style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#E5E6E9", flexShrink: 0 }}></span>
<span style={{ display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A606B" }}>Contact person</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px" }}>[Name]</span><Link href="/contact" style={{ fontSize: "14px", fontWeight: 600, color: "#C8102E", textDecoration: "none" }}>Ask a question →</Link></span>
</div>
</div>
</section>


<section aria-labelledby="u15-season" style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 0 0", boxSizing: "border-box" }}>
<div style={{ position: "relative", aspectRatio: "1280 / 520", background: "#3A3F47", overflow: "hidden" }}>

</div>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "0 64px", padding: "0 36px" }}>
<div style={{ position: "relative", flex: "1 1 560px", maxWidth: "680px", marginTop: "-168px", background: "#FFFFFF", padding: "48px 48px 44px", boxSizing: "border-box", boxShadow: "0 24px 48px rgba(18,19,22,0.10)", display: "flex", flexDirection: "column", gap: "20px" }}>
<h2 className="dce-h2" id="u15-season" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>The U16 season</h2>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#3E434B" }}>U16 is the bridge to the national teams. Practices get faster and more tactical, players learn to prepare for games like a national team, and the staff of the U18 Men follow the group closely.</p>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#3E434B" }}>[Editor text: what a typical Talent Pool day looks like, how the camp fits in, and what players take back to their club.]</p>
</div>
<div style={{ flex: "1 1 300px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 32px", paddingTop: "40px" }}><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "24px 0", borderTop: "1px solid #D8DADE" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "52px", letterSpacing: "-0.04em", lineHeight: "1" }}>[8]</span><span style={{ fontSize: "15px", fontWeight: 600, color: "#16181C" }}>Talent Pool days</span><span style={{ fontSize: "14px", color: "#5A606B" }}>Saturdays, spread over the season</span></div><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "24px 0", borderTop: "1px solid #D8DADE" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "52px", letterSpacing: "-0.04em", lineHeight: "1" }}>[1]</span><span style={{ fontSize: "15px", fontWeight: 600, color: "#16181C" }}>U16 camp</span><span style={{ fontSize: "14px", color: "#5A606B" }}>Two days, on and off the ice</span></div><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "24px 0", borderTop: "1px solid #D8DADE" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "52px", letterSpacing: "-0.04em", lineHeight: "1" }}>3v3</span><span style={{ fontSize: "15px", fontWeight: 600, color: "#16181C" }}>Small-area games</span><span style={{ fontSize: "14px", color: "#5A606B" }}>More puck touches, more decisions</span></div><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "24px 0", borderTop: "1px solid #D8DADE" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "52px", letterSpacing: "-0.04em", lineHeight: "1" }}>[2]</span><span style={{ fontSize: "15px", fontWeight: 600, color: "#16181C" }}>Testing moments</span><span style={{ fontSize: "14px", color: "#5A606B" }}>Start and end of season</span></div></div>
</div>
</div>
</section>




<section aria-labelledby="u15-look" style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 36px 0", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "flex-start" }}>
<div style={{ flex: "1 1 320px", maxWidth: "400px", position: "sticky", top: "32px", display: "flex", flexDirection: "column", gap: "20px" }}>
<h2 className="dce-h2" id="u15-look" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>What we look for</h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3E434B" }}>Four things we watch at U16. Not a checklist to pass, but what players and their clubs can work on all season.</p>
</div>
<div style={{ flex: "2 1 600px", borderTop: "2px solid #16181C" }}>
<div style={{ display: "flex", gap: "32px", padding: "14px 0", borderBottom: "1px solid #D8DADE", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B" }}><span style={{ flex: "0 0 200px" }}></span><span style={{ flex: "1 1 0" }}>At U16</span><span style={{ flex: "1 1 0" }}>Work on it at your club</span></div>

<div style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "32px 0", borderBottom: "1px solid #D8DADE" }}>
<span style={{ flex: "0 0 200px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "28px", letterSpacing: "-0.025em", lineHeight: "1.1" }}>Speed of play</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#16181C" }}>Skating, thinking and moving the puck at a higher tempo.</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>Shorter drills at full speed; fewer stops for explanations.</span>
</div>

<div style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "32px 0", borderBottom: "1px solid #D8DADE" }}>
<span style={{ flex: "0 0 200px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "28px", letterSpacing: "-0.025em", lineHeight: "1.1" }}>Hockey sense</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#16181C" }}>Reading the play, playing your role in a system, adjusting during a game.</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>Use video or a whiteboard after games: what did we see, what do we change?</span>
</div>

<div style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "32px 0", borderBottom: "1px solid #D8DADE" }}>
<span style={{ flex: "0 0 200px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "28px", letterSpacing: "-0.025em", lineHeight: "1.1" }}>Compete</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#16181C" }}>Battles along the boards and in front of the net, every shift.</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>Small-area battle drills with a winner and a loser.</span>
</div>

<div style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "32px 0", borderBottom: "1px solid #D8DADE" }}>
<span style={{ flex: "0 0 200px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "28px", letterSpacing: "-0.025em", lineHeight: "1.1" }}>Off-ice habits</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#16181C" }}>Strength, recovery, food and school: preparing like a national team player.</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>Agree on a simple off-ice routine with players and parents.</span>
</div>

</div>
</div>
</section>


<section style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 36px 0", boxSizing: "border-box" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "16px 48px", alignItems: "flex-end", marginBottom: "48px" }}>
<h2 className="dce-h2" style={{ margin: "0", flex: "1 1 560px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>The road ahead for players born in [year]</h2>
<p style={{ margin: "0", flex: "0 1 380px", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>Season by season, from the Talent Pool to the national teams.</p>
</div>
<ol style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", gap: "6px", overflowX: "auto" }}>

<li style={{ flex: "1 1 0", minWidth: "170px", minHeight: "168px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "8px", padding: "24px 40px 24px 44px", boxSizing: "border-box", background: "#F1F2F3", color: "#8C919A", clipPath: "polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%)", paddingLeft: "32px" }}>
<span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.04em", opacity: 0.8 }}>2024–25</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.03em", lineHeight: "1" }}>U14</span>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.85 }}>Talent Pool</span>
</li>

<li style={{ flex: "1 1 0", minWidth: "170px", minHeight: "168px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "8px", padding: "24px 40px 24px 44px", boxSizing: "border-box", background: "#F1F2F3", color: "#8C919A", clipPath: "polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%, 22px 50%)" }}>
<span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.04em", opacity: 0.8 }}>2025–26</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.03em", lineHeight: "1" }}>U15</span>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.85 }}>Talent Pool</span>
</li>

<li style={{ flex: "1 1 0", minWidth: "170px", minHeight: "168px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "8px", padding: "24px 40px 24px 44px", boxSizing: "border-box", background: "#C8102E", color: "#FFFFFF", clipPath: "polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%, 22px 50%)" }}>
<span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.04em", opacity: 0.8 }}>2026–27</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.03em", lineHeight: "1" }}>U16</span>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.85 }}>You are here</span>
</li>

<li style={{ flex: "1 1 0", minWidth: "170px", minHeight: "168px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "8px", padding: "24px 40px 24px 44px", boxSizing: "border-box", background: "#16181C", color: "#FFFFFF", clipPath: "polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%, 22px 50%)" }}>
<span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.04em", opacity: 0.8 }}>2027–28</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.03em", lineHeight: "1" }}>U18</span>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.85 }}>National team</span>
</li>

<li style={{ flex: "1 1 0", minWidth: "170px", minHeight: "168px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "8px", padding: "24px 40px 24px 44px", boxSizing: "border-box", background: "#16181C", color: "#FFFFFF", clipPath: "polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%, 22px 50%)" }}>
<span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.04em", opacity: 0.8 }}>2029–30</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.03em", lineHeight: "1" }}>U20</span>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.85 }}>National team</span>
</li>

</ol>
<div style={{ display: "flex", flexWrap: "wrap", gap: "40px", marginTop: "48px" }}>
<div style={{ flex: "1 1 380px", display: "flex", flexDirection: "column", gap: "8px", paddingTop: "24px", borderTop: "2px solid #16181C" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C8102E" }}>Next season</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>U18 Men: the first national team</span>
<span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>[What changes: camps through the season, test days, and the IIHF U18 World Championship.]</span>
</div>
<div style={{ flex: "1 1 380px", display: "flex", flexDirection: "column", gap: "8px", paddingTop: "24px", borderTop: "1px solid #D8DADE" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5A606B" }}>Not selected for U16 this year?</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>You stay in the game</span>
<span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>Keep developing in your club. Every season starts with a new selection day. <Link href="/talent-pool#selection" style={{ fontWeight: 600, color: "#16181C" }}>How selection works</Link></span>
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
<span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}><span aria-hidden="true" style={{ width: "8px", height: "8px", background: "#C8102E" }}></span>Season highlight</span>
<h2 className="dce-h2" id="u15-hl" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "72px", letterSpacing: "-0.04em", lineHeight: "0.95", maxWidth: "760px" }}>Watersley Tournament</h2>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#C9CCD1", maxWidth: "560px" }}>The last Talent Pool highlight: an international U16 tournament against other national teams, and the final test before the U18 Men.</p>
</div>
<div style={{ flex: "0 0 auto", display: "flex", alignItems: "baseline", gap: "14px", paddingLeft: "32px", borderLeft: "2px solid #C8102E" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "120px", letterSpacing: "-0.05em", lineHeight: "0.85" }}><Countdown to="2027-05-14T00:00:00" /></span>
<span style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C9CCD1", lineHeight: "1.4" }}>days<br />to go</span>
</div>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", marginTop: "56px" }}><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 24px 20px 0", borderTop: "1px solid rgba(255,255,255,0.18)" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>Dates</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em", lineHeight: "1.25" }}>[DD – DD] May 2027</span></div><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 24px 20px 0", borderTop: "1px solid rgba(255,255,255,0.18)" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>Where</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em", lineHeight: "1.25" }}>Watersley, Sittard (NL)</span></div><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 24px 20px 0", borderTop: "1px solid rgba(255,255,255,0.18)" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>Who goes</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em", lineHeight: "1.25" }}>The U16 Talent Pool group, about [22] players</span></div><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 24px 20px 0", borderTop: "1px solid rgba(255,255,255,0.18)" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>Opponents</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em", lineHeight: "1.25" }}>U16 national teams of [countries]</span></div></div>
<ol style={{ listStyle: "none", margin: "32px 0 0", padding: "0", display: "flex", flexWrap: "wrap", gap: "2px" }}><li style={{ flex: "1 1 180px", minHeight: "196px", display: "flex", flexDirection: "column", gap: "14px", padding: "22px 22px 20px", background: "#C8102E", boxSizing: "border-box" }}>
<span style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#FFFFFF" }}><span>Opening game</span><span style={{ color: "rgba(255,255,255,0.85)" }}>[DD] May</span></span>
<span style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "2px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1" }}><span>BEL</span><span style={{ color: "rgba(255,255,255,0.85)", fontSize: "15px", fontWeight: 500, letterSpacing: "0", padding: "4px 0" }}>vs</span><span>[XXX]</span></span>
<span style={{ fontSize: "14px", color: "rgba(255,255,255,0.85)" }}>[time]</span>
</li><li style={{ flex: "1 1 180px", minHeight: "196px", display: "flex", flexDirection: "column", gap: "14px", padding: "22px 22px 20px", background: "#1E2126", boxSizing: "border-box" }}>
<span style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#8C919A" }}><span>Game 2</span><span style={{ color: "#8C919A" }}>[DD] May</span></span>
<span style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "2px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1" }}><span>BEL</span><span style={{ color: "#8C919A", fontSize: "15px", fontWeight: 500, letterSpacing: "0", padding: "4px 0" }}>vs</span><span>[XXX]</span></span>
<span style={{ fontSize: "14px", color: "#8C919A" }}>[time]</span>
</li><li style={{ flex: "1 1 180px", minHeight: "196px", display: "flex", flexDirection: "column", gap: "14px", padding: "22px 22px 20px", background: "#1E2126", boxSizing: "border-box" }}>
<span style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#8C919A" }}><span>Game 3</span><span style={{ color: "#8C919A" }}>[DD] May</span></span>
<span style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "2px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1" }}><span>BEL</span><span style={{ color: "#8C919A", fontSize: "15px", fontWeight: 500, letterSpacing: "0", padding: "4px 0" }}>vs</span><span>[XXX]</span></span>
<span style={{ fontSize: "14px", color: "#8C919A" }}>[time]</span>
</li><li style={{ flex: "1 1 180px", minHeight: "196px", display: "flex", flexDirection: "column", gap: "14px", padding: "22px 22px 20px", background: "#1E2126", boxSizing: "border-box" }}>
<span style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#8C919A" }}><span>Game 4</span><span style={{ color: "#8C919A" }}>[DD] May</span></span>
<span style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "2px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "34px", letterSpacing: "-0.03em", lineHeight: "1" }}><span>BEL</span><span style={{ color: "#8C919A", fontSize: "15px", fontWeight: 500, letterSpacing: "0", padding: "4px 0" }}>vs</span><span>[XXX]</span></span>
<span style={{ fontSize: "14px", color: "#8C919A" }}>[time]</span>
</li></ol>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 32px", marginTop: "28px" }}><a href="#" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#FFFFFF", textDecoration: "none" }}>Travel and practical info <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></a><a href="#" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#FFFFFF", textDecoration: "none" }}>Photos from last year <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></a><span style={{ marginLeft: "auto", fontSize: "14px", color: "#8C919A" }}>Results appear here during the tournament.</span></div>
</div>
</section>


<CalendarSection id="u15-calendar" title={'U16 calendar'} subscribeLabel={'Subscribe to U16'} entries={entries} note={'Invitations and practical details are sent to selected players by email.'} />
<section style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 0 0", boxSizing: "border-box" }}>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "16px 48px", margin: "0 36px 48px" }}>
<h2 className="dce-h2" style={{ margin: "0 auto 0 0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1" }}>U16 staff</h2>
<p style={{ margin: "0", flex: "0 1 420px", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>The coaches who work with the U16 group, and who to contact with questions.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", rowGap: "48px" }}>

<div style={{ flex: "1 1 300px", padding: "0 36px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<div style={{ aspectRatio: "4 / 5", background: "#E5E6E9", position: "relative" }}></div>
<span style={{ marginTop: "22px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>[Name]</span>
<span style={{ marginTop: "6px", fontSize: "15px", color: "#5A606B" }}>Head coach U16</span>
<span style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>U16</span>
</div>

<div style={{ flex: "1 1 300px", padding: "0 36px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<div style={{ aspectRatio: "4 / 5", background: "#E5E6E9", position: "relative" }}></div>
<span style={{ marginTop: "22px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>[Name]</span>
<span style={{ marginTop: "6px", fontSize: "15px", color: "#5A606B" }}>Assistant coach U16</span>
<span style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>U16</span>
</div>

<div style={{ flex: "1 1 300px", padding: "0 36px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<div style={{ aspectRatio: "4 / 5", background: "#E5E6E9", position: "relative" }}></div>
<span style={{ marginTop: "22px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>[Name]</span>
<span style={{ marginTop: "6px", fontSize: "15px", color: "#5A606B" }}>Talent Pool Manager</span>
<span style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>Contact person</span>
</div>

</div>
</div>
</section>


<section style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "144px 36px 144px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "56px" }}>
<div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "20px", alignSelf: "flex-start" }}>
<h2 className="dce-h2" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>U16 questions</h2>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>Didn&apos;t find your answer?</p>
<Link href="/contact" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "48px", padding: "0 22px", border: "1px solid #16181C", borderRadius: "2px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>Ask the Talent Pool<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#16181C" strokeWidth="1.6" /></svg></Link>
</div>
<div style={{ flex: "1.6 1 560px", borderTop: "2px solid #16181C" }}>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>Who goes to the Watersley Tournament?<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>The U16 Talent Pool group. Travel, stay and any contribution are explained by email before you confirm.</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>Does the Talent Pool replace club training?<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>No. Players keep training and playing with their club; Talent Pool days and camps come on top.</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>How does the step to U18 Men work?<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>The U18 Men staff follow the U16 group all season. Players are invited to the national team test days and camps.</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>What if my child is not called up for U18 next season?<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>Keep developing in the club. Clubs can send their best players to the two national team test days every season.</p></details>

</div>
</div>
</section>


    </main>
  )
}
