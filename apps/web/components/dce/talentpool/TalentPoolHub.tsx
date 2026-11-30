import type { JSX } from "react"
import Link from "@/components/dce/LocaleLink"
import type { CalendarEntry } from "@/lib/calendar"
import { CalendarSection } from "@/components/dce/shared/CalendarSection"

/* Ported from the approved design (A+ Belgian red). Text in [brackets]
   is placeholder copy to be replaced with real content. */
export function TalentPoolHub({
  entries,
}: {
  entries: CalendarEntry[]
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
<nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "#C9CCD1" }}><Link href="/" style={{ color: "#C9CCD1", textDecoration: "none" }}>Home</Link> <span aria-hidden="true">/</span> Talent Pool</nav>
<h1 className="dce-h1" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "88px", lineHeight: "0.95", letterSpacing: "-0.04em" }}>Talent Pool</h1>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#E2E4E8", maxWidth: "560px" }}>The first step beyond the club. The federation brings together the most promising U14, U15 and U16 players, and all girls U14–16, to train, learn and grow towards the national teams.</p>
</div>
<div style={{ flex: "1 1 300px", padding: "4px 36px", borderLeft: "1px solid rgba(255,255,255,0.25)", display: "flex", flexDirection: "column", gap: "10px", boxSizing: "border-box" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}>Next Talent Pool day</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>Sat 12 Dec · 09:00</span>
<span style={{ fontSize: "15px", lineHeight: "1.5", color: "#C9CCD1" }}>U14 · U15 · U16<br />[Rink, city]</span>
<a href="#tp-calendar" style={{ marginTop: "6px", fontSize: "15px", fontWeight: 600, color: "#FFFFFF", textDecoration: "none" }}>Talent Pool calendar →</a>
</div>
</div>
</div>
</section>


<section aria-label="Categories" style={{ position: "relative", marginTop: "-72px", padding: "0 40px" }}>
<div className="dce-panel-in" style={{ maxWidth: "1280px", margin: "0 auto", background: "#FFFFFF", boxShadow: "0 24px 48px rgba(18,19,22,0.10)", display: "flex", flexWrap: "wrap" }}>

<Link href="/talentpools/u14" style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: "10px", padding: "36px 32px 32px", boxSizing: "border-box", textDecoration: "none", minHeight: "230px", borderRight: "1px solid #E5E6E9" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "30px", letterSpacing: "-0.025em", lineHeight: "1" }}>U14</span>
<span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#5A606B" }}>Born in [year]</span>
<span style={{ fontSize: "15px", lineHeight: "1.5", color: "#3E434B" }}>The first Talent Pool year: learning how we work, on and off the ice.</span>
<span style={{ marginTop: "auto", paddingTop: "10px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#C8102E" }}>View U14<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</Link>

<Link href="/talentpools/u15" style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: "10px", padding: "36px 32px 32px", boxSizing: "border-box", textDecoration: "none", minHeight: "230px", borderRight: "1px solid #E5E6E9" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "30px", letterSpacing: "-0.025em", lineHeight: "1" }}>U15</span>
<span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#5A606B" }}>Born in [year]</span>
<span style={{ fontSize: "15px", lineHeight: "1.5", color: "#3E434B" }}>More detail, more responsibility, a first look at national team hockey.</span>
<span style={{ marginTop: "auto", paddingTop: "10px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#C8102E" }}>View U15<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</Link>

<Link href="/talentpools/u16" style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: "10px", padding: "36px 32px 32px", boxSizing: "border-box", textDecoration: "none", minHeight: "230px", borderRight: "1px solid #E5E6E9" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "30px", letterSpacing: "-0.025em", lineHeight: "1" }}>U16</span>
<span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#5A606B" }}>Born in [year]</span>
<span style={{ fontSize: "15px", lineHeight: "1.5", color: "#3E434B" }}>The last Talent Pool year, preparing for the U18 Men national team.</span>
<span style={{ marginTop: "auto", paddingTop: "10px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#C8102E" }}>View U16<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</Link>

<Link href="/talentpools/girls" style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: "10px", padding: "36px 32px 32px", boxSizing: "border-box", textDecoration: "none", minHeight: "230px" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "30px", letterSpacing: "-0.025em", lineHeight: "1" }}>Girls U14–16</span>
<span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#5A606B" }}>Born in [years]</span>
<span style={{ fontSize: "15px", lineHeight: "1.5", color: "#3E434B" }}>One combined Talent Pool for girls, preparing for U18 Women.</span>
<span style={{ marginTop: "auto", paddingTop: "10px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 600, color: "#C8102E" }}>View Girls U14–16<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</Link>

</div>
</section>




<section id="selection" style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 36px 0", boxSizing: "border-box" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "24px 48px", alignItems: "flex-end", marginBottom: "56px" }}>
<h2 className="dce-h2" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02", flex: "1 1 520px", maxWidth: "760px" }}>How players get in</h2>
<p style={{ flex: "1 1 340px", margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3E434B" }}>Every season starts with a selection day. Players come through their club or through federation scouting, in Belgium and abroad.</p>
</div>
<ol style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexWrap: "wrap" }}>

<li style={{ flex: "1 1 280px", paddingRight: "40px", boxSizing: "border-box" }}>
<div style={{ position: "relative", height: "22px", marginBottom: "28px" }}><span aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", top: "10px", height: "2px", background: "#C8102E" }}></span><span aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", background: "#FFFFFF", border: "2px solid #16181C" }}></span></div>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "15px" }}>01</span>
<span style={{ display: "block", marginTop: "8px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em", lineHeight: "1.1" }}>Clubs send their best players</span>
<p style={{ margin: "12px 0 0", fontSize: "15px", lineHeight: "1.55", color: "#5A606B", maxWidth: "320px" }}>Club coaches put forward the players they believe are ready for the next step.</p>
</li>

<li style={{ flex: "1 1 280px", paddingRight: "40px", boxSizing: "border-box" }}>
<div style={{ position: "relative", height: "22px", marginBottom: "28px" }}><span aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", top: "10px", height: "2px", background: "#C8102E" }}></span><span aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", background: "#FFFFFF", border: "2px solid #16181C" }}></span></div>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "15px" }}>02</span>
<span style={{ display: "block", marginTop: "8px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em", lineHeight: "1.1" }}>Federation scouting</span>
<p style={{ margin: "12px 0 0", fontSize: "15px", lineHeight: "1.55", color: "#5A606B", maxWidth: "320px" }}>Our staff watch games in Belgium and abroad and call up players they see.</p>
</li>

<li style={{ flex: "1 1 280px", paddingRight: "40px", boxSizing: "border-box" }}>
<div style={{ position: "relative", height: "22px", marginBottom: "28px" }}><span aria-hidden="true" style={{ display: "none" }}></span><span aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "22px", height: "22px", borderRadius: "50%", boxSizing: "border-box", background: "#C8102E" }}></span></div>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 500, fontSize: "15px" }}>03</span>
<span style={{ display: "block", marginTop: "8px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em", lineHeight: "1.1" }}>Selection day</span>
<p style={{ margin: "12px 0 0", fontSize: "15px", lineHeight: "1.55", color: "#5A606B", maxWidth: "320px" }}>On-ice 3 vs 3 games plus tests of physical strength and conditioning.</p>
</li>

</ol>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 28px", marginTop: "56px", padding: "28px 32px", background: "#F6F4F3" }}>
<svg aria-hidden="true" width="44" height="44" viewBox="0 0 44 44"><path d="M 34 14 A 13 13 0 1 0 35 27" fill="none" stroke="#C8102E" strokeWidth="3" strokeLinecap="round" /><path d="M 28 13 L 35 13.5 L 34.5 6.5" fill="none" stroke="#C8102E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
<div style={{ flex: "1 1 420px", display: "flex", flexDirection: "column", gap: "4px" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "20px", letterSpacing: "-0.01em" }}>Not selected this year? You stay in the game.</span>
<span style={{ fontSize: "15px", lineHeight: "1.5", color: "#3E434B" }}>Players grow at different speeds. Keep developing in your club — every season there is a new selection day, and many players join the Talent Pool a year later.</span>
</div>
</div>
</div>
</section>


<CalendarSection id="tp-calendar" title={'Talent Pool calendar'} subscribeLabel={'Subscribe'} entries={entries} filters={[{ id: "all", label: "All" }, { id: "u14", label: "U14", slugs: ["u14"] }, { id: "u15", label: "U15", slugs: ["u15"] }, { id: "u16", label: "U16", slugs: ["u16"] }, { id: "girls", label: "Girls U14–16", slugs: ["girls"] }]} note={'Invitations and practical details are sent to selected players by email.'} />
<section id="practical" style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 36px 128px", boxSizing: "border-box" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "16px 48px", alignItems: "flex-end", marginBottom: "40px" }}>
<h2 className="dce-h2" style={{ margin: "0", flex: "1 1 520px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>Practical information</h2>
<p style={{ margin: "0", flex: "0 1 420px", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>Everything parents and players need to know before a Talent Pool day or camp.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", borderTop: "2px solid #16181C" }}><div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "10px", padding: "28px 40px 32px 0", boxSizing: "border-box", borderBottom: "1px solid #D8DADE" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>Invitations</span><span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>Selected players receive an invitation by email about two weeks before each Talent Pool day or camp, with times and location. Please confirm attendance.</span></div><div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "10px", padding: "28px 40px 32px 0", boxSizing: "border-box", borderBottom: "1px solid #D8DADE" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>Where we train</span><span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>Talent Pool days take place at [main rink, city]. Camps may be elsewhere: the invitation always has the exact address.</span></div><div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "10px", padding: "28px 40px 32px 0", boxSizing: "border-box", borderBottom: "1px solid #D8DADE" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>What to bring</span><span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>Full hockey gear, a water bottle, training clothes and shoes for off-ice, and a snack. Goalies bring their full goalie gear.</span></div><div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "10px", padding: "28px 40px 32px 0", boxSizing: "border-box", borderBottom: "1px solid #D8DADE" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>Arrival and pick-up</span><span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>Arrive 45 minutes before the start. Parents are welcome to watch from the stands. [Pick-up time.]</span></div><div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "10px", padding: "28px 40px 32px 0", boxSizing: "border-box", borderBottom: "1px solid #D8DADE" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>If your child can&apos;t come</span><span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>Let the Talent Pool Manager know as soon as possible by replying to the invitation. Missing a day is no problem when there is a reason.</span></div><div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "10px", padding: "28px 40px 32px 0", boxSizing: "border-box", borderBottom: "1px solid #D8DADE" }}><span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>Health and insurance</span><span style={{ fontSize: "15px", lineHeight: "1.6", color: "#5A606B" }}>Players are insured through their RBIHF licence. Tell us about injuries or medical needs before the day.</span></div></div>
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
<span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}><span aria-hidden="true" style={{ width: "8px", height: "8px", background: "#C8102E" }}></span>For club coaches</span>
<h2 className="dce-h2" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>Developing players, together with the clubs.</h2>
<p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#C9CCD1", maxWidth: "440px" }}>The Talent Pool only works with the clubs behind it. Here is what we look for, how to put a player forward and when your players are with us.</p>
</div>
<div style={{ flex: "1.4 1 560px", display: "flex", flexWrap: "wrap", gap: "1px", background: "rgba(255,255,255,0.14)", alignSelf: "flex-start" }}>

<a href="#selection" style={{ flex: "1 1 260px", minHeight: "200px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px", background: "#16181C", color: "#FFFFFF", textDecoration: "none", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>What we look for</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>The qualities we look for at U14, U15 and U16, on and off the ice.</span>
<span style={{ marginTop: "auto", paddingTop: "12px" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</a>

<a href="#selection" style={{ flex: "1 1 260px", minHeight: "200px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px", background: "#16181C", color: "#FFFFFF", textDecoration: "none", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>Put a player forward</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>How and when clubs send players to selection day. [Process and deadline]</span>
<span style={{ marginTop: "auto", paddingTop: "12px" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</a>

<a href="#tp-calendar" style={{ flex: "1 1 260px", minHeight: "200px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px", background: "#16181C", color: "#FFFFFF", textDecoration: "none", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>When your players are with us</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>Subscribe to the Talent Pool calendar to plan around it.</span>
<span style={{ marginTop: "auto", paddingTop: "12px" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</a>

<a href="#club-coaches" style={{ flex: "1 1 260px", minHeight: "200px", display: "flex", flexDirection: "column", gap: "10px", padding: "32px", background: "#16181C", color: "#FFFFFF", textDecoration: "none", boxSizing: "border-box" }}>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "22px", letterSpacing: "-0.015em" }}>Coach education</span>
<span style={{ fontSize: "15px", lineHeight: "1.55", color: "#C9CCD1" }}>Upcoming courses and clinics for club coaches.</span>
<span style={{ marginTop: "auto", paddingTop: "12px" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#C8102E" strokeWidth="1.6" /></svg></span>
</a>

</div>
</div>
</section>


<section style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "128px 0 0", boxSizing: "border-box" }}>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "16px 48px", margin: "0 36px 48px" }}>
<h2 className="dce-h2" style={{ margin: "0 auto 0 0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1" }}>The people behind it</h2>
<p style={{ margin: "0", flex: "0 1 420px", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>The Talent Pool staff work with players on the ice and with clubs, parents and coaches off it.</p>
</div>
<div style={{ display: "flex", flexWrap: "wrap", rowGap: "48px" }}>

<div style={{ flex: "1 1 300px", padding: "0 36px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<div style={{ aspectRatio: "4 / 5", background: "#E5E6E9", position: "relative" }}></div>
<span style={{ marginTop: "22px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>[Name]</span>
<span style={{ marginTop: "6px", fontSize: "15px", color: "#5A606B" }}>Talent Pool Manager</span>
<span style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>Contact person</span>
</div>

<div style={{ flex: "1 1 300px", padding: "0 36px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<div style={{ aspectRatio: "4 / 5", background: "#E5E6E9", position: "relative" }}></div>
<span style={{ marginTop: "22px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>[Name]</span>
<span style={{ marginTop: "6px", fontSize: "15px", color: "#5A606B" }}>Head coach Talent Pool</span>
<span style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>U14 · U15 · U16</span>
</div>

<div style={{ flex: "1 1 300px", padding: "0 36px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<div style={{ aspectRatio: "4 / 5", background: "#E5E6E9", position: "relative" }}></div>
<span style={{ marginTop: "22px", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>[Name]</span>
<span style={{ marginTop: "6px", fontSize: "15px", color: "#5A606B" }}>Girls Talent Pool lead</span>
<span style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C8102E" }}>Girls U14–16</span>
</div>

</div>
</div>
</section>


<section style={{ padding: "0 40px" }}>
<div className="dce-reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "144px 36px 144px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "56px" }}>
<div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "20px", alignSelf: "flex-start" }}>
<h2 className="dce-h2" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "56px", letterSpacing: "-0.035em", lineHeight: "1.02" }}>Questions from parents</h2>
<p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#3E434B" }}>Didn&apos;t find your answer?</p>
<Link href="/contact" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "48px", padding: "0 22px", border: "1px solid #16181C", borderRadius: "2px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>Ask the Talent Pool<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="#16181C" strokeWidth="1.6" /></svg></Link>
</div>
<div style={{ flex: "1.6 1 560px", borderTop: "2px solid #16181C" }}>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>Which category is my child in this season?<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>Each category page shows the birth years for the current season. Choose the category above.</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>Does the Talent Pool replace club training?<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>No. Players keep training and playing with their club; Talent Pool days and camps come on top.</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>My child plays abroad. Can they be selected?<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>Yes. Federation staff also scout players abroad. [How to let us know]</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>How are selected players informed?<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>Selected players receive an invitation by email with all practical details.</p></details>

<details style={{ borderBottom: "1px solid #D8DADE" }}><summary style={{ listStyle: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", minHeight: "84px", cursor: "pointer", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "24px", letterSpacing: "-0.02em" }}>What if my child is not selected?<span aria-hidden="true" style={{ flexShrink: 0, width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #D8DADE", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" fill="none" stroke="#C8102E" strokeWidth="1.8" /></svg></span></summary><p style={{ margin: "0 0 28px", fontSize: "17px", lineHeight: "1.6", color: "#3E434B", maxWidth: "640px" }}>They stay in the game. Every season there is a new selection day, and players grow at different speeds.</p></details>

</div>
</div>
</section>


    </main>
  )
}
