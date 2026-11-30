import type { JSX } from "react"
import { getCopy } from "@/lib/copy"
import { DATE_LOCALE, DEFAULT_LOCALE, isLocale } from "@/lib/i18n"
import { nextEventFrom } from "@/components/dce/shared/nextEvent"
import type { Metadata } from "next"
import Link from "@/components/dce/LocaleLink"
import { getCalendarEntries } from "@/lib/sanityClient"
import { CalendarBrowser } from "@/components/dce/calendar/CalendarBrowser"

export const revalidate = 60

export const metadata: Metadata = {
  title: "Calendar — Development Center of Excellence",
  description: "Every Talent Pool day, test day, camp and tournament of the season. Filter on what matters to you and subscribe.",
}

export default async function CalendarPage({ params }: { params: Promise<{ lang: string }> }): Promise<JSX.Element> {
  const { lang: l } = await params
  const lang = isLocale(l) ? l : DEFAULT_LOCALE
  const c = await getCopy("calendar", lang)
  const entries = await getCalendarEntries(lang)
  const next = nextEventFrom(entries, DATE_LOCALE[lang])
  return (
    <main data-pagefind-body className="dce-page" style={{ background: "#FFFFFF" }}>
<section style={{ position: "relative", background: "#16181C", color: "#FFFFFF", overflow: "hidden" }}>
<svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: "0" }}>
<defs>
<pattern id="chDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.6" fill="#FFFFFF" /></pattern>
<linearGradient id="chFade" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="0.7" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
<mask id="chMask"><rect width="100%" height="100%" fill="url(#chFade)" /></mask>
</defs>
<rect width="100%" height="100%" fill="url(#chDots)" opacity="0.28" mask="url(#chMask)" />
</svg>
<div style={{ position: "relative", padding: "0 40px" }}>
<div className="dce-hero-in" style={{ maxWidth: "1280px", margin: "0 auto", padding: "88px 0 184px", display: "flex", flexWrap: "wrap", alignItems: "flex-end" }}>
<div style={{ flex: "2 1 600px", padding: "0 36px", display: "flex", flexDirection: "column", gap: "22px", boxSizing: "border-box" }}>
<nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "#C9CCD1" }}><Link href="/" style={{ color: "#C9CCD1", textDecoration: "none" }}>{c.p001}</Link> <span aria-hidden="true">/</span> <span style={{ color: "#FFFFFF" }}>{c.p002}</span></nav>
<h1 className="dce-h1" style={{ margin: "0", fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "88px", lineHeight: "0.95", letterSpacing: "-0.04em" }}>{c.p003}</h1>
<p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55", color: "#E2E4E8", maxWidth: "560px" }}>{c.p004}</p>
</div>
<div style={{ flex: "1 1 300px", padding: "4px 36px", borderLeft: "1px solid rgba(255,255,255,0.25)", display: "flex", flexDirection: "column", gap: "8px", boxSizing: "border-box" }}>
<span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9CCD1" }}>{c.p005}</span>
<span style={{ fontFamily: "var(--font-heading), 'Inter Tight', sans-serif", fontWeight: 600, fontSize: "32px", letterSpacing: "-0.025em", lineHeight: "1.05" }}>{next ? next.title : c.p006}</span>
<span style={{ fontSize: "15px", color: "#C9CCD1" }}>{next ? [next.date + next.when, next.venue].filter(Boolean).join(" · ") : c.p007}</span>
</div>
</div>
</div>
</section>


<CalendarBrowser entries={entries} />
    </main>
  )
}
