import type { JSX } from "react"
import Link from "@/components/dce/LocaleLink"
import type { CalendarEntry } from "@/lib/calendar"
import { CalendarSection } from "@/components/dce/shared/CalendarSection"
import { Countdown } from "@/components/dce/shared/Countdown"

/* Ported from the approved design (A+ Belgian red). Text in [brackets]
   is placeholder copy to be replaced with real content. */
export function GoaliePage({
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
<pattern id="ghDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.6" fill="#FFFFFF" /></pattern>
<linearGradient id="ghFade" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="0.7" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
<mask id="ghMask"><rect width="100%" height="100%" fill="url(#ghFade)" /></mask>
</defs>
<rect width="100%" height="100%" fill="url(#ghDots)" opacity="0.28" mask="url(#ghMask)" />
</svg>
<div style={{ position: "relative", padding: "0 40px" }}>
<div className="dce-hero-in" style={{ maxWidth: "1280px", margin: "0 auto", padding: "96px 0 200px", display: "flex", flexWrap: "wrap", alignItems: "flex-end" }}>
<div style={{ flex: "2 1 600px", padding: "0 36px", display: "flex", flexDirection: "column", gap: "22px", boxSizing: "border-box" }}>
<nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "#C9CCD1" }}><Link href="/" style={{ color: "#C9CCD1", textDecoration: "none" }}>Home</Link> <span aria-hidden="true">/</span> <span style={{ color: "#FFFFFF" }}>Goalie Development</span></nav>
<h1 className="dce-h1" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "88px", lineHeight: "0.95", letterSpacing: "-0.04em" }}>Goalie Development</h1>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#E2E4E8", maxWidth: "600px" }}>Extra training for every young goalie in Belgium. From any club, in the Talent Pool or not.</p>
</div>
<div style={{ flex: "1 1 300px", padding: "4px 36px", borderLeft: "1px solid rgba(255,255,255,0.25)", display: "flex", flexDirection: "column", gap: "8px", boxSizing: "border-box" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}>Open to all goalies</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "44px", letterSpacing: "-0.03em", lineHeight: "1" }}>U10 – U20</span>
<span style={{ fontSize: "15px", color: "#C9CCD1" }}>Born [2007 – 2017]</span>
</div>
</div>
</div>
</section>
<section aria-label="What we offer" style={{ position: "relative", marginTop: "-136px", padding: "0 40px" }}>
<div className="dce-panel-in" style={{ maxWidth: "1280px", margin: "0 auto", background: "#FFFFFF", boxShadow: "0 24px 48px rgba(18,19,22,0.10)", padding: "48px 0 44px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", rowGap: "40px" }}><div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "12px", padding: "0 36px", boxSizing: "border-box" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C8102E" }}>Every month</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "32px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>Goalie practices</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#3E434B" }}>On-ice sessions only for goalies, in small groups by age, with federation goalie coaches.</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>[Sunday mornings] · [Rink, city]</span>
<a href="#goalie-calendar" style={{ marginTop: "auto", paddingTop: "12px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>Practice dates <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></a>
</div><div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "12px", padding: "0 36px", boxSizing: "border-box", borderLeft: "1px solid #E5E6E9" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C8102E" }}>Summer and winter</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "32px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>Goalie camps</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#3E434B" }}>Two to three days of goalie training on and off the ice, with video and goalie-specific fitness.</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>[July] and [February]</span>
<a href="#goalie-calendar" style={{ marginTop: "auto", paddingTop: "12px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>Camp dates <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></a>
</div><div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "12px", padding: "0 36px", boxSizing: "border-box", borderLeft: "1px solid #E5E6E9" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C8102E" }}>For club goalie coaches</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "32px", letterSpacing: "-0.03em", lineHeight: "1.05" }}>Coach with us</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#3E434B" }}>Club goalie coaches are welcome on the ice during practices, to learn the same language and drills.</span>
<span style={{ fontSize: "14px", color: "#5A606B" }}>Free for club coaches</span>
<a href="#coaches" style={{ marginTop: "auto", paddingTop: "12px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>How it works <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></a>
</div></div>
</section>
<section aria-labelledby="why" style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 36px 0", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "40px 80px", alignItems: "flex-start" }}>
<div style={{ flex: "1 1 480px", display: "flex", flexDirection: "column", gap: "22px" }}>
<h2 className="dce-h2" id="why" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>Why goalies get their own program</h2>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#3E434B", maxWidth: "520px" }}>Most clubs don&apos;t have a dedicated goalie coach, so many young goalies learn the position on their own. Belgium needs more goalies who can play at the top level. Goalie Development gives every goalie the same expert coaching, wherever they play.</p>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#3E434B", maxWidth: "520px" }}>Goalies in the Talent Pool or a national team train with their group like everyone else. Goalie Development comes on top.</p>
</div>
<div style={{ flex: "1 1 440px", borderBottom: "1px solid #D8DADE" }}><div style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderTop: "1px solid #D8DADE" }}><span style={{ flex: "0 0 120px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.04em", lineHeight: "1" }}>[1]</span><span style={{ fontSize: "16px", lineHeight: "1.55", color: "#3E434B" }}>goalie on the ice for 60 minutes. The most decisive position in the game.</span></div><div style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderTop: "1px solid #D8DADE" }}><span style={{ flex: "0 0 120px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.04em", lineHeight: "1" }}>[40+]</span><span style={{ fontSize: "16px", lineHeight: "1.55", color: "#3E434B" }}>young goalies in Belgium who never get goalie-specific coaching at their club.</span></div><div style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderTop: "1px solid #D8DADE" }}><span style={{ flex: "0 0 120px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.04em", lineHeight: "1" }}>[2]</span><span style={{ fontSize: "16px", lineHeight: "1.55", color: "#3E434B" }}>goalies needed on every national team roster, plus one in reserve.</span></div></div>
</div>
</section>
<section aria-labelledby="join" style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 36px 0", boxSizing: "border-box" }}>
<div style={{ position: "relative", padding: "56px", background: "#F6F4F3", display: "flex", flexWrap: "wrap", gap: "40px 72px" }}>
<div style={{ flex: "1 1 340px", display: "flex", flexDirection: "column", gap: "18px" }}>
<h2 className="dce-h2" id="join" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>How to join</h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "400px" }}>No selection, no try-out. Every goalie in the age group is welcome. You sign up through the RBIHF shop.</p>
<a href="https://www.rbihf.be/shop" target="_blank" rel="noreferrer" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "52px", padding: "0 26px", background: "#16181C", color: "#FFFFFF", textDecoration: "none", fontSize: "16px", fontWeight: 600 }}>Sign up in the RBIHF shop ↗</a>
</div>
<ol style={{ flex: "1.5 1 520px", listStyle: "none", margin: "0", padding: "0", borderTop: "2px solid #16181C" }}>
<li style={{ display: "flex", gap: "24px", padding: "24px 0", borderBottom: "1px solid #D8DADE" }}><span style={{ flex: "0 0 48px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "28px", color: "#C8102E" }}>1</span><span style={{ display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px" }}>Sign up in the RBIHF shop</span><span style={{ fontSize: "15px", color: "#5A606B" }}>Choose Goalie Development on rbihf.be, for practices or a camp. [Per season or per camp.]</span></span></li>
<li style={{ display: "flex", gap: "24px", padding: "24px 0", borderBottom: "1px solid #D8DADE" }}><span style={{ flex: "0 0 48px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "28px", color: "#C8102E" }}>2</span><span style={{ display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px" }}>Get the practice dates</span><span style={{ fontSize: "15px", color: "#5A606B" }}>By email after you sign up, per age group, with rink and times.</span></span></li>
<li style={{ display: "flex", gap: "24px", padding: "24px 0", borderBottom: "1px solid #D8DADE" }}><span style={{ flex: "0 0 48px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "28px", color: "#C8102E" }}>3</span><span style={{ display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px" }}>Come to the ice</span><span style={{ fontSize: "15px", color: "#5A606B" }}>Full goalie gear. Let us know if you can&apos;t make it.</span></span></li>
</ol>
</div>
</div>
</section>
<section aria-labelledby="focus" style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 36px 0", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "flex-start" }}>
<div style={{ flex: "1 1 320px", maxWidth: "400px", position: "sticky", top: "32px", display: "flex", flexDirection: "column", gap: "20px" }}>
<h2 className="dce-h2" id="focus" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>What we work on</h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3E434B" }}>The focus by age, and what club coaches can do between our sessions.</p>
</div>
<div style={{ flex: "2 1 600px", borderTop: "2px solid #16181C" }}>
<div style={{ display: "flex", gap: "32px", padding: "14px 0", borderBottom: "1px solid #D8DADE", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#5A606B" }}><span style={{ flex: "0 0 200px" }}></span><span style={{ flex: "1 1 0" }}>Our focus</span><span style={{ flex: "1 1 0" }}>At your club</span></div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "32px 0", borderBottom: "1px solid #D8DADE" }}>
<span style={{ flex: "0 0 200px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "28px", letterSpacing: "-0.025em", lineHeight: "1.1" }}>U10 – U12</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#16181C" }}>Stance, skating, movement in the crease. Getting comfortable in the gear and having fun.</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>Give goalies their own five minutes of skating and movement in every practice.</span></div><div style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "32px 0", borderBottom: "1px solid #D8DADE" }}>
<span style={{ flex: "0 0 200px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "28px", letterSpacing: "-0.025em", lineHeight: "1.1" }}>U13 – U16</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#16181C" }}>Positioning, angles, rebound control, playing the puck, reading the play.</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>Use shooters in drills to work the goalie too: a shot every drill, rebounds live.</span></div><div style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", padding: "32px 0", borderBottom: "1px solid #D8DADE" }}>
<span style={{ flex: "0 0 200px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "28px", letterSpacing: "-0.025em", lineHeight: "1.1" }}>U18 – U20</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#16181C" }}>Game management, tracking under traffic, video analysis, the mental side of the position.</span>
<span style={{ flex: "1 1 220px", fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>Talk through the game with your goalie afterwards; share video if you film games.</span></div>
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
<span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}><span aria-hidden="true" style={{ width: "8px", height: "8px", background: "#C8102E" }}></span>Season highlight</span>
<h2 className="dce-h2" id="gk-hl" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "72px", letterSpacing: "-0.04em", lineHeight: "0.95", maxWidth: "760px" }}>Summer Goalie Camp</h2>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#C9CCD1", maxWidth: "560px" }}>Three days only for goalies: the biggest goalie event of the year, open to every young goalie in Belgium.</p>
</div>
<div style={{ flex: "0 0 auto", display: "flex", alignItems: "baseline", gap: "14px", paddingLeft: "32px", borderLeft: "2px solid #C8102E" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "120px", letterSpacing: "-0.05em", lineHeight: "0.85" }}><Countdown to="2027-07-12T00:00:00" /></span>
<span style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C9CCD1", lineHeight: "1.4" }}>days<br />to go</span>
</div>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", marginTop: "56px" }}><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 24px 20px 0", borderTop: "1px solid rgba(255,255,255,0.18)" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>Dates</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em", lineHeight: "1.25" }}>[DD – DD] July 2027</span></div><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 24px 20px 0", borderTop: "1px solid rgba(255,255,255,0.18)" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>Where</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em", lineHeight: "1.25" }}>[Rink, city]</span></div><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 24px 20px 0", borderTop: "1px solid rgba(255,255,255,0.18)" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>Who</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em", lineHeight: "1.25" }}>Goalies born [2009 – 2016]</span></div><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 24px 20px 0", borderTop: "1px solid rgba(255,255,255,0.18)" }}><span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>Places</span><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.015em", lineHeight: "1.25" }}>[40], first come, first served</span></div></div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", marginTop: "56px" }}>
<div style={{ flex: "1.3 1 520px" }}>
<span style={{ display: "block", marginBottom: "8px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>A day at camp</span>
<ol style={{ listStyle: "none", margin: "0", padding: "0", borderTop: "2px solid #FFFFFF" }}><li style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ flex: "0 0 64px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "18px", color: "#8C919A" }}>08:30</span><span style={{ fontSize: "16px", color: "#C9CCD1" }}>Arrival and gear check</span></li><li style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ flex: "0 0 64px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "18px", color: "#C8102E" }}>09:00</span><span style={{ fontSize: "16px", color: "#FFFFFF" }}>On ice: movement and edges</span></li><li style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ flex: "0 0 64px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "18px", color: "#8C919A" }}>10:30</span><span style={{ fontSize: "16px", color: "#C9CCD1" }}>Off ice: goalie fitness and reaction</span></li><li style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ flex: "0 0 64px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "18px", color: "#8C919A" }}>12:00</span><span style={{ fontSize: "16px", color: "#C9CCD1" }}>Lunch together</span></li><li style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ flex: "0 0 64px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "18px", color: "#8C919A" }}>13:00</span><span style={{ fontSize: "16px", color: "#C9CCD1" }}>Video: watching your own saves</span></li><li style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ flex: "0 0 64px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "18px", color: "#C8102E" }}>14:00</span><span style={{ fontSize: "16px", color: "#FFFFFF" }}>On ice: saves, rebounds, game situations</span></li><li style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.12)" }}><span style={{ flex: "0 0 64px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "18px", color: "#8C919A" }}>16:00</span><span style={{ fontSize: "16px", color: "#C9CCD1" }}>Pick-up</span></li></ol>
</div>
<div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: "28px" }}>
<div style={{ aspectRatio: "16 / 10", background: "#2A2E34", position: "relative" }}></div>
<div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8C919A" }}>Included</span>
<ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "10px" }}><li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.5", color: "#E2E4E8" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink: 0, marginTop: "4px" }}><path d="M3 8.5l3 3 7-7" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg><span>[4] hours on the ice every day</span></li><li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.5", color: "#E2E4E8" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink: 0, marginTop: "4px" }}><path d="M3 8.5l3 3 7-7" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg><span>Goalie coaches from the Talent Pool and national teams</span></li><li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.5", color: "#E2E4E8" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink: 0, marginTop: "4px" }}><path d="M3 8.5l3 3 7-7" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg><span>Video of your own saves to take home</span></li><li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.5", color: "#E2E4E8" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" style={{ flexShrink: 0, marginTop: "4px" }}><path d="M3 8.5l3 3 7-7" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg><span>Lunch, drinks and a camp jersey</span></li></ul>
</div>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 28px", marginTop: "4px" }}>
<a href="https://www.rbihf.be/shop" target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "52px", padding: "0 26px", background: "#FFFFFF", color: "#16181C", textDecoration: "none", fontSize: "16px", fontWeight: 600 }}>Sign up in the RBIHF shop ↗</a>
<a href="#" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#FFFFFF", textDecoration: "none" }}>Photos from last year <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="dce-arr"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></a>
</div>
</div>
</div>
</div>

</section>
<CalendarSection id="goalie-calendar" title={'Goalie calendar'} subscribeLabel={'Subscribe'} entries={entries} note={'Practices are open to every goalie in the age group. Camp places are limited; details follow by email after you sign up.'} />
<section id="coaches" style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "144px 0 0", boxSizing: "border-box" }}>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "16px 32px", margin: "0 36px 44px" }}>
<h2 className="dce-h2" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02", marginRight: "auto" }}>The goalie coaches</h2>
<p style={{ margin: "0", flex: "0 1 420px", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>They also coach the goalies of the Talent Pool and the national teams, so every goalie learns the same language.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", rowGap: "48px" }}>

<div style={{ flex: "1 1 300px", padding: "0 36px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<div style={{ aspectRatio: "4 / 5", background: "#E5E6E9", position: "relative" }}></div>
<span style={{ marginTop: "22px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>[Name]</span>
<span style={{ marginTop: "6px", fontSize: "15px", color: "#5A606B" }}>Head of Goalie Development</span>
<span style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>Contact person</span>
</div>

<div style={{ flex: "1 1 300px", padding: "0 36px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<div style={{ aspectRatio: "4 / 5", background: "#E5E6E9", position: "relative" }}></div>
<span style={{ marginTop: "22px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>[Name]</span>
<span style={{ marginTop: "6px", fontSize: "15px", color: "#5A606B" }}>Goalie coach</span>
<span style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>Talent Pool · U18</span>
</div>

<div style={{ flex: "1 1 300px", padding: "0 36px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<div style={{ aspectRatio: "4 / 5", background: "#E5E6E9", position: "relative" }}></div>
<span style={{ marginTop: "22px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>[Name]</span>
<span style={{ marginTop: "6px", fontSize: "15px", color: "#5A606B" }}>Goalie coach</span>
<span style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>U20 · camps</span>
</div>

</div>
</div>
</section>
<section style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "144px 36px 144px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "56px" }}>
<div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "20px", alignSelf: "flex-start" }}>
<h2 className="dce-h2" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>Goalie questions</h2>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>Didn&apos;t find your answer?</p>
<Link href="/contact" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "48px", padding: "0 22px", border: "1px solid #16181C", borderRadius: "2px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>Ask the goalie coaches<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#16181C" strokeWidth="1.6" /></svg></Link>
</div>
<div style={{ flex: "1.6 1 560px", borderTop: "2px solid #16181C" }}>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>Does my child need to be in the Talent Pool?<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>No. Goalie Development is open to every young goalie in Belgium, from any club.</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>From what age can goalies join?<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>[From U10.] Practices are grouped by age so every goalie trains at the right level.</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>Does it replace goalie training at the club?<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>No. It comes on top of club hockey. We share what we work on with club coaches.</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>How do we sign up, and what does it cost?<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>Through the RBIHF shop on rbihf.be. The price per season or per camp is shown there.</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>My club has no goalie coach. Can someone help?<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>Yes. Club coaches are welcome to join our practices on the ice and learn the drills.</p></details>

</div>
</div>
</section>
    </main>
  )
}
